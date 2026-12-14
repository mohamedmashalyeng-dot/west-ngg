<?php
// Contact form endpoint for westngg.com. Replaces the old WordPress plugin.
//
// Protocol (unchanged from the plugin, so main.js works as before):
//   POST action=init -> {success:true, data:{nonce, token}}
//   POST action=send + form fields + nonce + token -> {success:true, data:{message}}
//   Errors -> {success:false, data:{message, code}}; code "expired" makes the page fetch a new token.
//
// Built from src/server/contact.php: the build fills in the recipient and the topic list
// from src/content/site.mjs. Edit those there, not in dist/.

declare(strict_types=1);

const MAIL_TO = '__MAIL_TO__';
const MAIL_FROM = '__MAIL_FROM__';
const SITE_NAME = 'WEST NGG';
const TOKEN_MIN_AGE = 2;        // seconds; faster than this is a bot
const TOKEN_MAX_AGE = 2 * 3600; // seconds; the page refreshes tokens after 90 minutes
const RATE_LIMIT = 5;           // messages per IP ...
const RATE_WINDOW = 600;        // ... per 10 minutes

$INTERESTS = json_decode('__INTERESTS__', true);

$MSG = [
    'failed'  => 'لم نتمكن من إرسال رسالتك الآن. حاول لاحقًا أو تواصل معنا بالهاتف أو واتساب.',
    'expired' => 'انتهت صلاحية النموذج. اضغط إرسال مرة أخرى.',
    'invalid' => 'راجع البيانات المكتوبة ثم حاول مرة أخرى.',
    'limited' => 'أرسلت رسائل كثيرة في وقت قصير. انتظر قليلًا أو تواصل معنا بالهاتف أو واتساب.',
    'ok'      => 'تم الإرسال.',
];

function respond(int $status, bool $ok, array $data): void
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    header('X-Content-Type-Options: nosniff');
    echo json_encode(['success' => $ok, 'data' => $data], JSON_UNESCAPED_UNICODE);
    exit;
}

function fail(int $status, string $message, string $code): void
{
    respond($status, false, ['message' => $message, 'code' => $code]);
}

// Private folder for the signing key and rate-limit counters. On Hostinger the parent of
// the site folder (public_html) is the domain folder, which the web cannot reach.
function private_dir(): string
{
    foreach ([dirname(__DIR__), sys_get_temp_dir()] as $base) {
        $dir = rtrim($base, '/\\') . DIRECTORY_SEPARATOR . '.westngg-contact';
        if (is_dir($dir) || @mkdir($dir, 0700, true)) {
            if (is_writable($dir)) return $dir;
        }
    }
    return '';
}

function secret(string $dir): string
{
    if ($dir === '') return '';
    $file = $dir . DIRECTORY_SEPARATOR . 'secret.php';
    if (is_file($file)) {
        $value = include $file;
        if (is_string($value) && strlen($value) >= 32) return $value;
    }
    $value = bin2hex(random_bytes(32));
    // A .php file prints nothing even if it is ever served.
    if (@file_put_contents($file, "<?php return '" . $value . "';\n", LOCK_EX) === false) return '';
    @chmod($file, 0600);
    return $value;
}

function sign(string $secret, string $payload): string
{
    return hash_hmac('sha256', $payload, $secret);
}

function client_ip(): string
{
    return (string) ($_SERVER['REMOTE_ADDR'] ?? 'unknown');
}

// Returns false when this IP has already sent RATE_LIMIT messages in the window.
function rate_ok(string $dir): bool
{
    if ($dir === '') return true;
    $file = $dir . DIRECTORY_SEPARATOR . 'rate-' . hash('sha256', client_ip()) . '.json';
    $now = time();
    $handle = @fopen($file, 'c+');
    if (!$handle) return true;
    flock($handle, LOCK_EX);
    $hits = json_decode((string) stream_get_contents($handle), true);
    $hits = array_values(array_filter(is_array($hits) ? $hits : [], fn ($t) => is_int($t) && $t > $now - RATE_WINDOW));
    $allowed = count($hits) < RATE_LIMIT;
    if ($allowed) $hits[] = $now;
    ftruncate($handle, 0);
    rewind($handle);
    fwrite($handle, json_encode($hits));
    flock($handle, LOCK_UN);
    fclose($handle);
    return $allowed;
}

// UTF-8 length and truncation without needing the mbstring extension.
function utf8_len(string $s): int
{
    return (int) preg_match_all('/./su', $s);
}

function utf8_cut(string $s, int $max): string
{
    return preg_match('/^.{0,' . $max . '}/su', $s, $m) ? $m[0] : '';
}

// A POSTed text field, trimmed, without control characters (invalid UTF-8 becomes '').
function field(string $name, int $max): string
{
    $value = $_POST[$name] ?? '';
    if (!is_string($value)) return '';
    $value = trim(str_replace("\r\n", "\n", $value));
    // Drop control characters except newlines and tabs.
    $value = (string) preg_replace('/[^\P{C}\n\t]/u', '', $value);
    return utf8_cut($value, $max);
}

function mime_header(string $text): string
{
    return '=?UTF-8?B?' . base64_encode($text) . '?=';
}

// ---------------------------------------------------------------------------

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    fail(405, $MSG['failed'], 'method');
}

// Same-origin only: browsers send Origin on POST from fetch().
$origin = (string) ($_SERVER['HTTP_ORIGIN'] ?? '');
if ($origin !== '') {
    $originHost = (string) parse_url($origin, PHP_URL_HOST);
    $originPort = parse_url($origin, PHP_URL_PORT);
    if ($originPort) $originHost .= ':' . $originPort;
    if (strcasecmp($originHost, (string) ($_SERVER['HTTP_HOST'] ?? '')) !== 0) fail(403, $MSG['failed'], 'origin');
}

$dir = private_dir();
$secret = secret($dir);
if ($secret === '') fail(500, $MSG['failed'], 'config');

$action = $_POST['action'] ?? '';

if ($action === 'init') {
    $nonce = bin2hex(random_bytes(16));
    $issued = (string) time();
    respond(200, true, ['nonce' => $nonce, 'token' => $issued . '.' . sign($secret, $issued . '|' . $nonce)]);
}

if ($action !== 'send') fail(400, $MSG['failed'], 'action');

// Token check.
$nonce = field('nonce', 64);
$parts = explode('.', field('token', 200), 2);
if (count($parts) !== 2 || !ctype_digit($parts[0]) || !hash_equals(sign($secret, $parts[0] . '|' . $nonce), $parts[1])) {
    fail(400, $MSG['expired'], 'expired');
}
$age = time() - (int) $parts[0];
if ($age > TOKEN_MAX_AGE) fail(400, $MSG['expired'], 'expired');
if ($age < TOKEN_MIN_AGE) fail(400, $MSG['failed'], 'too_fast');

// Honeypot: real visitors never see this field. Pretend it worked.
if (field('website', 200) !== '') respond(200, true, ['message' => $MSG['ok']]);

// Validation (same rules as the page).
$name = field('full_name', 100);
$phone = preg_replace('/[\s()\-]/', '', strtr(field('phone', 30), [
    '٠' => '0', '١' => '1', '٢' => '2', '٣' => '3', '٤' => '4', '٥' => '5', '٦' => '6', '٧' => '7', '٨' => '8', '٩' => '9',
    '۰' => '0', '۱' => '1', '۲' => '2', '۳' => '3', '۴' => '4', '۵' => '5', '۶' => '6', '۷' => '7', '۸' => '8', '۹' => '9',
]));
$email = field('email', 254);
$interest = field('interest', 40);
$message = field('message', 3000);
$consent = field('consent', 5);

$valid = utf8_len($name) >= 2
    && preg_match('/^\+?[0-9]{7,15}$/', (string) $phone)
    && ($email === '' || filter_var($email, FILTER_VALIDATE_EMAIL))
    && isset($INTERESTS[$interest])
    && utf8_len($message) >= 10
    && $consent === '1';
if (!$valid) fail(400, $MSG['invalid'], 'invalid');

if (!rate_ok($dir)) fail(429, $MSG['limited'], 'rate_limited');

// Compose and send.
date_default_timezone_set('Africa/Cairo');
$topic = $INTERESTS[$interest];
$page = utf8_cut((string) preg_replace('/[\x00-\x1F\x7F]/', '', rawurldecode((string) ($_SERVER['HTTP_REFERER'] ?? ''))), 300);

$body = implode("\n", [
    'رسالة جديدة من نموذج التواصل على westngg.com',
    '',
    'الاسم: ' . $name,
    'الهاتف: ' . $phone,
    'البريد: ' . ($email !== '' ? $email : '—'),
    'الموضوع: ' . $topic,
    '',
    'الرسالة:',
    $message,
    '',
    '—',
    'الوقت: ' . date('Y-m-d H:i') . ' (القاهرة)',
    'الصفحة: ' . ($page !== '' ? $page : '—'),
    'IP: ' . client_ip(),
]);

$headers = [
    'From: ' . mime_header(SITE_NAME . ' — موقع') . ' <' . MAIL_FROM . '>',
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: base64',
];
if ($email !== '') $headers[] = 'Reply-To: ' . $email;

$subject = mime_header('استفسار جديد: ' . $topic . ' — ' . $name);
$sent = @mail(MAIL_TO, $subject, chunk_split(base64_encode($body)), implode("\r\n", $headers), '-f' . MAIL_FROM);

if (!$sent) {
    error_log('westngg contact: mail() failed');
    fail(502, $MSG['failed'], 'mail');
}

respond(200, true, ['message' => $MSG['ok']]);
