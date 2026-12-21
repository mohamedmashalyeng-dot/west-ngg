import { html, href, ltr } from '../lib/html.mjs';
import { icon } from '../components/icons.mjs';
import {
  picture, logo, sectionHead, paragraphs, button, textLink, chips, galleryItem, bigProjectCard,
  iconTile, contactHref, ctaBand,
} from '../components/ui.mjs';
import { pageHero } from '../components/sections.mjs';
import { routes, whatsappLink } from '../content/site.mjs';
import { mall, westen, previous, previousIntro, current } from '../content/projects.mjs';

const num = (i) => String(i + 1).padStart(2, '0');
const mapEmbed = (q, z = 14) => `https://maps.google.com/maps?q=${encodeURIComponent(q)}&z=${z}&hl=ar&output=embed`;

// Clickable photos without captions; all photos of a page open in one lightbox set.
const photoSet = (items, group, layout) => html`<div class="photo-set photo-set--${layout}">
  ${items.map((g) => galleryItem(g, group, { sizes: layout === 'band' ? '50vw' : '(min-width: 900px) 40vw, 100vw' }))}
</div>`;

const crumbs = (label) => [{ label: 'الرئيسية', href: '/' }, { label: 'مشاريعنا', href: routes.projects }, { label }];

// Full-bleed photo hero used by the project landing pages.
// On phones the photo sits above the text instead of behind it.
function landingHero({ image, alt, crumbsFor, children, cls = '' }) {
  return html`<section class="landing-hero theme-dark ${cls}" aria-labelledby="page-title">
    <div class="landing-hero__media">${picture(image, { alt, eager: true, sizes: '100vw' })}</div>
    <div class="container landing-hero__inner">
      <nav class="crumbs" aria-label="مسار التصفح"><ol>
        ${crumbsFor.map((c, i) => (i === crumbsFor.length - 1 ? html`<li><span aria-current="page">${c.label}</span></li>` : html`<li><a href="${href(c.href)}">${c.label}</a></li>`))}
      </ol></nav>
      <div class="landing-hero__content">${children}</div>
    </div>
  </section>`;
}

function otherProjects(slug) {
  const items = [...current, { slug: 'previous', name: 'أعمالنا السابقة', path: routes.previous, cover: 'grand-heights-after', type: 'جراند هايتس · الكرمة · جازل' }]
    .filter((p) => p.slug !== slug);
  return html`<section class="section section--mist section--tight" aria-labelledby="others-title">
    <div class="container">
      ${sectionHead({ title: 'استكشف المزيد', id: 'others-title', action: textLink('كل المشاريع', routes.projects) })}
      <ul class="other-projects">
        ${items.map(
          (o) => html`<li><a href="${href(o.path)}">
            ${picture(o.cover, { alt: '', sizes: '120px' })}
            <span><strong>${o.name}</strong><span>${o.type}${o.area ? ` · ${o.area}` : ''}</span></span>
          </a></li>`,
        )}
      </ul>
    </div>
  </section>`;
}

/* ---------- /مشاريعنا/ ---------- */

export function projectsIndex() {
  const body = html`
  ${pageHero({
    crumbs: [{ label: 'الرئيسية', href: '/' }, { label: 'مشاريعنا' }],
    eyebrow: 'مشاريعنا',
    title: 'ما نبنيه اليوم',
    lead: 'مشروعات تعكس خبرتنا في التطوير والتنفيذ، نمنحك من خلالها صورة واضحة عن رؤيتنا وخططنا في الدقي و6 أكتوبر وحدائق الأهرام.',
    aside: html`<ul class="jump-list" aria-label="انتقل إلى مشروع">
      <li><a href="${href(mall.path)}">${mall.name}<span>${mall.area}</span></a></li>
      <li><a href="${href(westen.path)}"><span lang="en" dir="ltr" class="jump-list__name">WESTEN</span><span>غرب الجامعة، 6 أكتوبر</span></a></li>
      <li><a href="${href(routes.previous)}">أعمالنا السابقة<span>جراند هايتس · الكرمة · جازل</span></a></li>
    </ul>`,
  })}

  <section class="section section--paper" aria-labelledby="current-title">
    <div class="container">
      ${sectionHead({ eyebrow: 'مشروعات WEST Development', title: 'مشروعاتنا الحالية', id: 'current-title' })}
      <div class="big-grid">${current.map((p) => bigProjectCard(p))}</div>
    </div>
  </section>

  <section class="section section--mist" aria-labelledby="prev-title">
    <div class="container">
      ${sectionHead({
        eyebrow: 'أعمالنا السابقة',
        title: previousIntro.title,
        lead: previousIntro.text,
        id: 'prev-title',
        action: button('كل الأعمال السابقة', routes.previous, { variant: 'outline' }),
      })}
      <ul class="prev-grid">
        ${previous.map(
          (p) => html`<li><a class="prev-tile" href="${href(p.path)}">
            ${picture(p.cover, { alt: '', sizes: '(min-width: 900px) 30vw, 100vw' })}
            <span class="prev-tile__body">
              <span class="prev-tile__name">${p.name} <span lang="en" dir="ltr">${p.nameEn}</span></span>
              <span class="prev-tile__meta">${p.type} – ${p.area}</span>
              <span class="prev-tile__fact">${p.keyFact}</span>
            </span>
          </a></li>`,
        )}
      </ul>
    </div>
  </section>

  ${ctaBand({ title: 'تبحث عن وحدة أو فرصة استثمار؟', text: 'أخبرنا بالنشاط أو المساحة التي تحتاجها، وسيرد عليك فريق المبيعات بما هو متاح.' })}`;

  return {
    path: routes.projects,
    active: 'projects',
    title: 'مشاريعنا: ميتنج بوينت مول و WESTEN وأعمالنا السابقة',
    description:
      'مشروعات WEST Development: ميتنج بوينت مول أول مول مرخص في حدائق الأهرام، و WESTEN في غرب الجامعة بمدينة 6 أكتوبر، وأعمالنا السابقة جراند هايتس والكرمة وجازل.',
    body,
  };
}

/* ---------- Meeting Point Mall ---------- */

export function mallPage() {
  const p = mall;
  const l = p.location;
  const waText = `مرحبًا، أريد معرفة المزيد عن ${p.name}.`;
  const body = html`
  ${landingHero({
    image: p.cover,
    alt: p.coverAlt,
    cls: 'landing-hero--mall',
    crumbsFor: crumbs(p.name),
    children: html`
      <h1 id="page-title" class="landing-hero__brand">${logo(p.logo, 'white', { alt: `${p.name} (${p.nameEn})`, height: 96 })}</h1>
      <p class="landing-hero__tagline">${p.tagline}</p>
      <div class="btn-row">
        ${button('إستثمر الآن', contactHref(p), { variant: 'gold' })}
        ${button('راسلنا على واتساب', whatsappLink(waText), { variant: 'outline-light', iconName: 'whatsapp', external: true })}
      </div>`,
  })}

  <section class="section section--paper mall-intro" aria-label="تعريف بالمشروع">
    <div class="container mall-intro__inner">
      <div class="mall-intro__text">
        ${paragraphs(p.intro)}
        ${chips(p.uses, 'chips--gold')}
      </div>
      <ul class="figure-cards">
        ${p.figures.map((f) => html`<li><strong>${ltr(f.value)}<span>${f.unit}</span></strong><p>${f.label}</p></li>`)}
      </ul>
    </div>
    <div class="container">${photoSet(p.photos.afterIntro, p.slug, 'lead')}</div>
  </section>

  <section class="section section--deep theme-dark" id="features" aria-labelledby="features-title">
    <div class="container">
      ${sectionHead({ eyebrow: p.nameEn, title: 'مميزات المول', id: 'features-title' })}
      <ol class="feature-cards">
        ${p.features.map(
          (f, i) => html`<li class="feature-card">
            <span class="feature-card__num">${num(i)}</span>
            <span class="feature-card__icon">${icon(f.icon, { size: 26 })}</span>
            <p>${f.text}</p>
          </li>`,
        )}
      </ol>
    </div>
  </section>

  ${photoSet(p.photos.afterFeatures, p.slug, 'band')}

  <section class="section section--paper" id="location" aria-labelledby="location-title">
    <div class="container loc-simple">
      <div class="loc-simple__text">
        <p class="eyebrow">الموقع</p>
        <h2 id="location-title">${l.title}</h2>
        ${paragraphs(l.text)}
        ${button(l.mapCta, l.mapLink, { variant: 'dark', iconName: 'map', external: true })}
      </div>
      <div class="loc-simple__map">
        <iframe src="${mapEmbed(l.mapCoords, 16)}" title="خريطة موقع ${p.name}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
      </div>
    </div>
    <div class="container">${photoSet(p.photos.afterLocation, p.slug, 'trio')}</div>
  </section>

  <section class="section section--mist section--tight" aria-label="صور المشروع">
    <div class="container">${photoSet(p.photos.site, p.slug, 'mosaic')}</div>
  </section>

  ${ctaBand({ title: 'عنوان نشاطك القادم في حدائق الأهرام', text: 'اسأل فريق المبيعات عن الوحدات المتاحة والمساحات المناسبة لنشاطك، من 39 إلى 900 م².', project: p })}
  ${otherProjects(p.slug)}`;

  return {
    path: p.path,
    active: 'projects',
    title: 'ميتنج بوينت مول (Meeting Point Mall) في قلب حدائق الأهرام',
    description:
      'Meeting Point Mall أول مول تجاري إداري طبي متكامل في حدائق الأهرام، أمام نادي حدائق الأهرام. أرض 3,000 م²، جراج 6,000 م²، ووحدات من 39 إلى 900 م².',
    body,
  };
}

/* ---------- WESTEN ---------- */


export function westenPage() {
  const p = westen;
  const a = p.advantages;
  const d = p.details;
  const waText = 'مرحبًا، أريد معرفة المزيد عن مشروع WESTEN في غرب الجامعة.';
  const body = html`
  ${landingHero({
    image: p.cover,
    alt: p.coverAlt,
    cls: 'landing-hero--westen',
    crumbsFor: crumbs('WESTEN | غرب الجامعة'),
    children: html`
      <h1 id="page-title">${p.hero.title}</h1>
      <p class="landing-hero__lead">${p.hero.text}</p>
      <p class="landing-hero__by">${p.hero.by}</p>
      <div class="btn-row">
        <a class="btn btn-gold btn-bounce" href="#advantages"><span>${p.hero.cta}</span><span class="btn-bounce__arrow">${icon('down', { size: 20 })}</span></a>
        ${button('راسلنا على واتساب', whatsappLink(waText), { variant: 'outline-light', iconName: 'whatsapp', external: true })}
      </div>`,
  })}

  <section class="section section--sand" id="advantages" aria-labelledby="adv-title">
    <div class="container">
      ${sectionHead({ eyebrow: a.eyebrow, title: a.title, lead: a.lead, id: 'adv-title' })}
      <ul class="adv-grid">${a.items.map((i) => iconTile(i))}</ul>
      <div class="adv-closing">
        <p>${a.text}</p>
        <p class="adv-closing__line">${a.closing}</p>
      </div>
    </div>
  </section>

  ${photoSet(p.photos.band, 'westen', 'band')}

  <section class="section section--paper" id="details" aria-labelledby="details-title">
    <div class="container">
      ${sectionHead({ eyebrow: 'WESTEN', title: d.title, lead: d.text, id: 'details-title' })}
      <div class="unit-cards unit-cards--with-cta">
        ${d.units.map(
          (u) => html`<article class="unit-card">
            <p class="unit-card__size"><strong>${ltr(u.size)}</strong><span>م²</span></p>
            <h3>وحدات بمساحة ${ltr(u.size)} م²</h3>
            <ul class="unit-card__facts">
              <li>${icon('layers', { size: 18 })}<span>تقع ${u.floor === 'الدور الأرضي' ? 'بالدور الأرضي' : 'بالأدوار المتكررة'}</span></li>
              <li>${icon('bed', { size: 18 })}<span>${u.rooms}</span></li>
              ${u.extra ? html`<li>${icon('tree', { size: 18 })}<span>${u.extra}</span></li>` : ''}
            </ul>
          </article>`,
        )}
        <aside class="unit-enquiry theme-dark" aria-labelledby="unit-enquiry-title">
          <h3 id="unit-enquiry-title">استفسر عن الوحدات المتاحة</h3>
          <p>اسأل فريق المبيعات عن الوحدات المتاحة بمساحات 168 و180 م²، وسنتواصل معك.</p>
          <div class="unit-enquiry__actions">
            ${button('أرسل استفسارك', contactHref(p), { variant: 'gold' })}
            ${button('راسلنا على واتساب', whatsappLink(waText), { variant: 'outline-light', iconName: 'whatsapp', external: true })}
          </div>
        </aside>
        <article class="unit-card unit-card--garage">
          <span class="unit-card__icon">${icon('car', { size: 30 })}</span>
          <div><h3>${d.garage.title}</h3><p>${d.garage.text}</p></div>
        </article>
      </div>
      ${photoSet(p.photos.pair, 'westen', 'pair')}
    </div>
  </section>

  ${ctaBand({ title: 'اكتشف وحدتك في WESTEN', text: 'اسأل فريق المبيعات عن الوحدات المتاحة بمساحات 168 و180 م².', project: p })}
  ${otherProjects(p.slug)}`;

  return {
    path: p.path,
    active: 'projects',
    title: 'WESTEN | غرب الجامعة – أكتوبر بارك: وحدات سكنية في 6 أكتوبر',
    description:
      'WESTEN من WEST Development في غرب الجامعة – أكتوبر بارك بمدينة 6 أكتوبر، قرب وصلة دهشور. وحدات 168 م² بحديقة خاصة 115 م² و180 م² بثلاث غرف نوم، وجراج مخصص.',
    body,
  };
}

/* ---------- أعمالنا السابقة ---------- */

function previousCard(p, i) {
  const bodyId = `${p.slug}-more`;
  // One photo per project; the rest open from it in the lightbox.
  const photos = [{ image: p.cover, alt: p.coverAlt }, ...p.gallery.filter((g) => g.image !== p.cover).map((g) => ({ image: g.image, alt: g.alt }))];
  return html`<article class="work-card" id="${p.slug}" aria-labelledby="${p.slug}-title">
    <div class="work-card__photo">
      ${photos.map((g, n) => galleryItem(g, p.slug, { sizes: '(min-width: 960px) 50vw, 100vw', cls: n ? 'is-extra' : '' }))}
      ${photos.length > 1 ? html`<span class="work-card__count" aria-hidden="true">${icon('expand', { size: 16 })}كل الصور (${photos.length})</span>` : ''}
    </div>
    <div class="work-card__body">
      <span class="work-card__num">${num(i)}</span>
      <h2 id="${p.slug}-title">${p.name} <span class="work-card__en" lang="en" dir="ltr">| ${p.nameEn}</span></h2>
      <p class="work-card__type">${icon('pin', { size: 17 })}<span>${p.type} – ${p.area}</span></p>
      <p class="work-card__summary">${p.summary}</p>
      <div class="more" data-more>
        <div class="more__body" id="${bodyId}">
          <h3 class="more__title">تفاصيل المشروع</h3>
          <div class="more__grid">
            ${p.blocks.map(
              (b) => html`<div class="more__block">
                <h4>${b.title}</h4>
                ${b.text ? html`<p>${b.text}</p>` : ''}
                <ul class="dot-list">${b.items.map((it) => html`<li>${it}</li>`)}</ul>
              </div>`,
            )}
            ${p.floors
              ? html`<div class="more__block">
                  <h4>مكونات المبنى</h4>
                  <ol class="floor-stack floor-stack--sm">${p.floors.map((f) => html`<li>${f}</li>`)}</ol>
                </div>`
              : ''}
          </div>
          <h3 class="more__title">الموقع والوجهات المحيطة</h3>
          <div class="place-groups">
            ${p.nearby.map((g) => html`<div class="place-group"><h4>${g.title}</h4>${chips(g.items)}</div>`)}
          </div>
        </div>
        <button class="more__toggle" type="button" aria-expanded="false" aria-controls="${bodyId}" hidden>
          <span data-more-label>عرض تفاصيل المشروع</span>${icon('chevron', { size: 20 })}
        </button>
      </div>
    </div>
  </article>`;
}

export function previousPage() {
  const body = html`
  <section class="collage-hero theme-dark" aria-labelledby="page-title">
    <div class="collage-hero__media" aria-hidden="true">
      ${picture('grand-heights-after', { alt: '', eager: true, sizes: '40vw' })}
      ${picture('karma-4', { alt: '', eager: true, sizes: '30vw' })}
      ${picture('gazel-photo', { alt: '', eager: true, sizes: '30vw' })}
    </div>
    <div class="container collage-hero__inner">
      <nav class="crumbs" aria-label="مسار التصفح"><ol>
        <li><a href="/">الرئيسية</a></li><li><a href="${href(routes.projects)}">مشاريعنا</a></li><li><span aria-current="page">أعمالنا السابقة</span></li>
      </ol></nav>
      <p class="eyebrow">أعمالنا السابقة</p>
      <h1 id="page-title">${previousIntro.title}</h1>
      <p class="collage-hero__names">${previousIntro.names}</p>
      <p class="collage-hero__names-en" lang="en" dir="ltr">${previousIntro.namesEn}</p>
      <ul class="jump-list" aria-label="انتقل إلى مشروع">
        ${previous.map((p) => html`<li><a href="#${p.slug}">${p.name}<span>${p.area}</span></a></li>`)}
      </ul>
    </div>
  </section>

  <section class="section section--paper section--tight" aria-labelledby="prev-intro">
    <div class="container why-block">
      <h2 id="prev-intro">${previousIntro.heading}</h2>
      <p class="lead">${previousIntro.text}</p>
    </div>
  </section>

  <section class="section section--mist" aria-label="المشروعات">
    <div class="container work-list">${previous.map((p, i) => previousCard(p, i))}</div>
  </section>

  ${ctaBand({ primary: { label: 'مشروعاتنا الحالية', href: routes.projects }, title: 'خبرة سابقة.. ومشروعات جديدة', text: 'تعرّف على مشروعاتنا الحالية: ميتنج بوينت مول في حدائق الأهرام و WESTEN في 6 أكتوبر.' })}
  ${otherProjects('previous')}`;

  return {
    path: routes.previous,
    active: 'projects',
    title: 'أعمالنا السابقة: جراند هايتس والكرمة وجازل',
    description:
      'خبرة بُنيت على أرض الواقع: جراند هايتس في 6 أكتوبر بوحدات من 225 إلى 370 م²، و6 عمارات الكرمة في حدائق الأهرام، ومبنى جازل متعدد الاستخدامات في الدقي.',
    body,
  };
}
