import { html, href, ltr } from '../lib/html.mjs';
import { icon } from '../components/icons.mjs';
import {
  picture, logo, sectionHead, paragraphs, button, textLink, bigProjectCard, contactChannels, enquiryForm,
} from '../components/ui.mjs';
import { routes } from '../content/site.mjs';
import { stats, aboutIntro, founder } from '../content/company.mjs';
import { current, areas, projectBySlug } from '../content/projects.mjs';
import { faqIntro, faqTopics } from '../content/investment.mjs';

function hero() {
  return html`<section class="hero theme-dark" aria-labelledby="hero-title">
    <div class="hero__media">${picture('mpm-front-dusk', { alt: '', eager: true, sizes: '100vw' })}</div>
    <div class="container hero__inner">
      <h1 id="hero-title" class="sr-only">West Development | نبيل غبريال جروب</h1>
      <ul class="hero-stats">
        ${stats.map(
          (s) => html`<li>
            <span class="hero-stats__value">${ltr(s.value)}</span>
            <span class="hero-stats__label">${s.ar}<span lang="en" dir="ltr">${s.en}</span></span>
          </li>`,
        )}
      </ul>
      <div class="btn-row">
        ${button('استكشف مشاريعنا', '#projects', { variant: 'gold' })}
        ${button('تواصل معنا', routes.contact, { variant: 'outline-light' })}
      </div>
    </div>
  </section>`;
}

function aboutSection() {
  return html`<section class="about-home" id="about" aria-labelledby="about-title">
    <div class="section section--paper">
      <div class="container about-home__intro">
        <div class="about-home__text">
          <p class="eyebrow">${aboutIntro.eyebrow}</p>
          <h2 id="about-title">${aboutIntro.title}</h2>
          <p class="lead">${aboutIntro.text}</p>
          ${textLink('اقرأ قصتنا', routes.about)}
        </div>
        <div class="about-home__logo">${logo('west-development-logo', 'navy', { alt: 'WEST Development', height: 150 })}</div>
      </div>
    </div>
    <article class="founder theme-dark" aria-labelledby="founder-name">
      <div class="container founder__inner">
        <div class="founder__visual">${logo('ngg-logo-ar', 'white', { alt: 'نبيل غبريال جروب', height: 140 })}</div>
        <div class="founder__content">
          <p class="founder__role">${founder.role}</p>
          <h3 id="founder-name" class="founder__name">${founder.name}</h3>
          <p class="founder__title">${founder.title}</p>
          <div class="founder__bio">${paragraphs(founder.bio)}</div>
          <ul class="founder__cos" aria-label="شركات المجموعة">
            <li>${logo('west-development-logo', 'white', { alt: 'WEST Development — التطوير العقاري', height: 72 })}</li>
            <li><span class="wordmark" lang="en" dir="ltr" role="img" aria-label="WEST Construction — البناء والتشييد">WEST<span>Construction</span></span></li>
          </ul>
        </div>
      </div>
    </article>
  </section>`;
}

function projectsSection() {
  return html`<section class="section section--mist" id="projects" aria-labelledby="projects-title">
    <div class="container">
      ${sectionHead({
        eyebrow: 'مشاريعنا',
        title: 'ما نبنيه اليوم',
        id: 'projects-title',
      })}
      <div class="big-grid">${current.map((p) => bigProjectCard(p))}</div>
      <div class="areas">
        <p class="areas__text">مشروعات تعكس خبرتنا في التطوير والتنفيذ، نمنحك من خلالها صورة واضحة عن رؤيتنا وخططنا</p>
        <ul class="areas__list">
          ${areas.map(
            (a) => html`<li class="area-tile">
              ${picture(a.image, { alt: '', sizes: '(min-width: 900px) 30vw, 100vw' })}
              <div class="area-tile__body">
                <h3>${icon('pin', { size: 20 })}<span>${a.name}</span></h3>
                <ul>${a.projects.map((s) => html`<li><a href="${href(projectBySlug[s].path)}">${projectBySlug[s].name}</a></li>`)}</ul>
              </div>
            </li>`,
          )}
        </ul>
        ${textLink('أعمالنا السابقة', routes.previous)}
      </div>
    </div>
  </section>`;
}

function faqSection() {
  return html`<section class="section section--paper" id="faq" aria-labelledby="faq-title">
    <div class="container">
      ${sectionHead({
        eyebrow: faqIntro.eyebrow,
        title: faqIntro.title,
        lead: faqIntro.text,
        id: 'faq-title',
        action: button('الأسئلة والاستثمار', routes.investment, { variant: 'dark' }),
      })}
      <ul class="topic-grid">
        ${faqTopics.map(
          (t) => html`<li><a class="topic-card" href="${href(t.path)}">
            <span class="topic-card__icon">${icon(t.icon, { size: 24 })}</span>
            <span class="topic-card__num">${String(t.number).padStart(2, '0')}</span>
            <span class="topic-card__title">${t.title}</span>
            <span class="topic-card__text">${t.text}</span>
            <span class="topic-card__more">${t.items.length} أسئلة ${icon('arrow', { size: 16 })}</span>
          </a></li>`,
        )}
      </ul>
    </div>
  </section>`;
}

function contactSection() {
  return html`<section class="section section--sand" id="contact" aria-labelledby="contact-title">
    <div class="container contact-layout">
      <div class="contact-layout__info theme-dark">
        <p class="eyebrow">تواصل معنا</p>
        <h2 id="contact-title">تحدّث مع فريق المبيعات</h2>
        <p>اسأل عن الوحدات المتاحة في ميتنج بوينت مول و WESTEN، أو اترك رسالتك وسنتواصل معك.</p>
        ${contactChannels()}
      </div>
      <div class="contact-layout__form" id="enquiry">${enquiryForm()}</div>
    </div>
  </section>`;
}

export function home() {
  return {
    path: '/',
    active: 'home',
    title: 'West Development | نبيل غبريال جروب — خبرة +20 عامًا و+1,000 تسليم',
    description:
      'West Development من نبيل غبريال جروب: خبرة تتجاوز 20 عامًا في الإنشاءات و1,000 وحدة تم تسليمها. اكتشف ميتنج بوينت مول في حدائق الأهرام و WESTEN في غرب الجامعة بمدينة 6 أكتوبر.',
    body: html`${hero()}${aboutSection()}${projectsSection()}${faqSection()}${contactSection()}`,
  };
}
