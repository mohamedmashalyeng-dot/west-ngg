import { html } from '../lib/html.mjs';
import { button } from '../components/ui.mjs';
import { pageHero } from '../components/sections.mjs';
import { routes } from '../content/site.mjs';
import { privacy } from '../content/privacy.mjs';

export function privacyPage() {
  const body = html`
  ${pageHero({
    crumbs: [{ label: 'الرئيسية', href: '/' }, { label: privacy.title }],
    eyebrow: privacy.eyebrow,
    title: privacy.title,
    lead: privacy.intro,
  })}

  <section class="section section--paper" aria-label="بنود سياسة الخصوصية">
    <div class="container">
      <div class="legal">
        ${privacy.sections.map(
          (s) => html`<section class="legal__item" aria-labelledby="privacy-${s.id}">
            <h2 id="privacy-${s.id}">${s.title}</h2>
            <p>${s.text}</p>
          </section>`,
        )}
        <div class="btn-row legal__back">
          ${button(privacy.back, routes.home, { variant: 'outline' })}
        </div>
      </div>
    </div>
  </section>`;

  return {
    path: routes.privacy,
    active: '',
    title: 'سياسة الخصوصية',
    description:
      'كيف تتعامل WEST Development NGG مع البيانات الشخصية التي ترسلها عبر موقع westngg.com ونماذج الاستفسار وإعلانات مشروعاتها، وكيف تطلب الوصول إلى بياناتك أو تصحيحها أو حذفها.',
    body,
  };
}
