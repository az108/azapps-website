// Builds the static AZ Apps Labs website into ./docs
// Usage: node build.mjs
// Texts of the apps live in src/apps.mjs, general texts in src/site.mjs.
import { mkdirSync, writeFileSync, readFileSync, readdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { apps } from './src/apps.mjs';
import { site, ui, legal } from './src/site.mjs';

const OUT = join(dirname(fileURLToPath(import.meta.url)), 'docs');
const LANGS = ['en', 'de'];
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const tr = (v, l) => (v && typeof v === 'object' && !Array.isArray(v) && (v.en !== undefined || v.de !== undefined)) ? v[l] : v;

// ---------- paths ----------
const prefix = l => (l === 'en' ? '' : 'de/');
const paths = {
  home: l => `${prefix(l)}`,
  app: (l, s) => `${prefix(l)}apps/${s}/`,
  privacy: l => (l === 'en' ? 'privacy/' : 'de/datenschutz/'),
  imprint: () => 'impressum/',
  appPrivacy: s => `apps/${s}/privacy/`,
  agreement: (s, version) => `apps/${s}/auftragsverarbeitung-${version}/`,
  appTerms: s => `apps/${s}/terms/`,
};
const hasAppPrivacy = s => existsSync(join(dirname(fileURLToPath(import.meta.url)), 'src', 'privacy', `${s}.html`));
/** Privacy policies of apps that have no page yet (no entry in src/apps.mjs): the stores need the address before the release.
 *  The name stands in the file: <section … data-app="Name">. No page links to them, and the sitemap leaves them out. */
const privacyOnly = readdirSync(join(dirname(fileURLToPath(import.meta.url)), 'src', 'privacy'))
  .map(f => f.replace(/\.html$/, '')).filter(s => !apps.some(a => a.slug === s))
  .map(slug => ({ slug, name: /data-app="([^"]+)"/.exec(readFileSync(join(dirname(fileURLToPath(import.meta.url)), 'src', 'privacy', `${slug}.html`), 'utf8'))?.[1] ?? slug, noPage: true }));
const hasAppTerms = s => existsSync(join(dirname(fileURLToPath(import.meta.url)), 'src', 'terms', `${s}.html`));
/** Data processing agreements, one page for each version: an app links to the version that was agreed to, so none is ever changed or removed.
 *  The file is called <slug>-<version>.html. */
const agreements = readdirSync(join(dirname(fileURLToPath(import.meta.url)), 'src', 'agreements'))
  .map(f => /^(.+)-(\d+)\.html$/.exec(f)).filter(Boolean).map(([file, slug, version]) => ({ file, version, app: apps.find(a => a.slug === slug) }));
/** Addresses from before an app was renamed. */
const moved = { 'apps/stundenwerk/': 'apps/lessonmemo/', 'de/apps/stundenwerk/': 'de/apps/lessonmemo/', 'apps/stundenwerk/privacy/': 'apps/lessonmemo/privacy/' };
const depthOf = p => p.split('/').filter(Boolean).length;
const relTo = (from, to) => '../'.repeat(depthOf(from)) + to;

// ---------- icons ----------
const I = {
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  devices: '<rect x="2" y="4" width="14" height="10" rx="2"/><path d="M6 18h6"/><rect x="17" y="8" width="5" height="12" rx="1.5"/>',
  tv: '<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8M9 2l3 3 3-3"/>',
  film: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 3v18M17 3v18M3 8h4M3 16h4M17 8h4M17 16h4"/>',
  record: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4" fill="currentColor"/>',
  pip: '<rect x="3" y="5" width="18" height="14" rx="2"/><rect x="12" y="11" width="7" height="6" rx="1" fill="currentColor"/>',
  remote: '<rect x="7" y="2" width="10" height="20" rx="3"/><circle cx="12" cy="8" r="2"/><path d="M10 14h4M10 17h4"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/>',
  board: '<rect x="3" y="4" width="5" height="16" rx="1.5"/><rect x="10" y="4" width="5" height="11" rx="1.5"/><rect x="17" y="4" width="4" height="7" rx="1.5"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>',
  cards: '<rect x="6" y="3" width="14" height="16" rx="2"/><path d="M4 7v12a2 2 0 0 0 2 2h10"/>',
  flame: '<path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-3 2-4 2-7 1 1 2 2 3 4 1-3 0-5 0-8z"/>',
  basket: '<path d="M3 9h18l-2 11H5L3 9zM8 9l4-6 4 6"/>',
  desk: '<path d="M3 9h18M5 9v11M19 9v11M9 9v5h6V9"/><rect x="8" y="3" width="8" height="6" rx="1"/>',
  sync: '<path d="M20 11a8 8 0 0 0-14.5-4M4 13a8 8 0 0 0 14.5 4"/><path d="M5 3v4h4M19 21v-4h-4"/>',
  contract: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 14h8M8 18h5"/>',
  letter: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  receipt: '<path d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
  store: '<path d="M4 7h16l-1 4H5L4 7zM5 11v9h14v-9M3 7l2-4h14l2 4"/>',
  bell: '<path d="M18 8a6 6 0 1 0-12 0c0 7-3 8-3 8h18s-3-1-3-8M13.7 21a2 2 0 0 1-3.4 0"/>',
  home: '<path d="M3 11l9-8 9 8M5 10v10h14V10"/>',
  noacc: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6M3 3l18 18"/>',
  eyeoff: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/><path d="M3 3l18 18"/>',
  tag: '<path d="M20 12l-8 8-9-9V3h8z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
  play: '<path d="M6 4l14 8-14 8z" fill="currentColor" stroke="none"/>',
  window: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
};
const icon = (n, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n] || ''}</svg>`;

// ---------- layout ----------
function page({ lang, path, title, description, body, mode, iconUrl, theme, altPath, langAnchors = false, extraHead = '', base = '' }) {
  const r = to => relTo(path, to);
  const t = ui[lang];
  const otherLang = lang === 'en' ? 'de' : 'en';
  const style = theme ? ` style="--accent:${theme.color};--accent2:${theme.color2};--glow:${theme.glow}"` : '';
  const abs = p => site.url ? `${site.url.replace(/\/$/, '')}/${p}` : null;
  const seo = site.url ? `
  <link rel="canonical" href="${abs(path)}">
  ${altPath ? `<link rel="alternate" hreflang="${lang}" href="${abs(path)}"><link rel="alternate" hreflang="${otherLang}" href="${abs(altPath)}">` : ''}
  <meta property="og:url" content="${abs(path)}">
  <meta property="og:image" content="${abs('assets/img/og.png')}">` : '';
  return `<!doctype html>
<html lang="${lang}"${style}>
<head>
  <meta charset="utf-8">${base ? `\n  <base href="${base}">` : ''}
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="theme-color" content="#04060C">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:type" content="website">${seo}
  <link rel="icon" href="${r('assets/img/logo.svg')}" type="image/svg+xml">
  <link rel="preload" href="${r('assets/fonts/manrope-latin-wght-normal.woff2')}" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="${r('assets/css/site.css')}">${extraHead}
</head>
<body data-mode="${mode || 'page'}"${iconUrl ? ` data-icon="${r(iconUrl)}"` : ''}>
  <a class="skip" href="#main">${t.skip}</a>
  <div class="backdrop" aria-hidden="true"></div>
  ${mode ? '<canvas id="scene" aria-hidden="true"></canvas>' : ''}
  <header class="site-header">
    <div class="wrap">
      <a class="brand" href="${r(paths.home(lang))}"><img src="${r('assets/img/logo.svg')}" alt="" width="30" height="30"><span>AZ Apps <small>Labs</small></span></a>
      <nav class="nav" aria-label="${t.navLabel}">
        <a class="hide-sm" href="${r(paths.home(lang))}#apps">${t.navApps}</a>
        <a class="hide-sm" href="${r(paths.home(lang))}#about">${t.navAbout}</a>
        <div class="lang-toggle" role="group" aria-label="Sprache / Language">${['de', 'en'].map(l => {
          const href = langAnchors ? `#${l}` : (l === lang ? r(path) : r(altPath || paths.home(l))) || "./";
          return `<a href="${href}" hreflang="${l}" lang="${l}"${langAnchors ? '' : ` data-setlang="${l}"`}${l === lang && !langAnchors ? ' aria-current="true"' : ''}>${l.toUpperCase()}</a>`;
        }).join('')}</div>
      </nav>
    </div>
  </header>
  <main id="main">
${body}
  </main>
  ${footer(lang, path)}
  <script type="module" src="${r('assets/js/main.js')}"></script>
</body>
</html>
`;
}

function footer(lang, path, extra = '') {
  const r = to => relTo(path, to);
  const t = ui[lang];
  return `<footer class="site-footer">
    <div class="wrap">
      <div>
        <a class="brand" href="${r(paths.home(lang))}"><img src="${r('assets/img/logo.svg')}" alt="" width="30" height="30"><span>AZ Apps <small>Labs</small></span></a>
        <p class="copy">© ${site.year} AZ Apps Labs · ${site.displayName}</p>
      </div>
      <nav aria-label="Footer">
        ${apps.map(a => `<a href="${r(paths.app(lang, a.slug))}">${a.name}</a>`).join('\n        ')}
        <a href="mailto:${site.email}">${t.contact}</a>
        <a href="${r(paths.privacy(lang))}">${t.privacy}</a>
        <a href="${r(paths.imprint())}">${t.imprint}</a>
      </nav>
    </div>
  </footer>`;
}

function storeButtons(app, lang) {
  const t = ui[lang];
  return app.stores.map(s => {
    const name = s.store === 'play' ? 'Google Play' : 'Microsoft Store';
    const ic = icon(s.store === 'play' ? 'play' : 'window');
    if (s.live && s.url) {
      return `<a class="btn primary" href="${esc(s.url)}" rel="noopener" target="_blank">${ic}<span class="two"><span class="sub">${t.getOn}</span>${name}</span></a>`;
    }
    return `<span class="btn disabled" aria-disabled="true">${ic}<span class="two"><span class="sub">${t.soonOn}</span>${name}</span></span>`;
  }).join('\n          ');
}

function statusLabel(app, lang) {
  return app.status === 'live' ? ui[lang].statusLive : ui[lang].statusSoon;
}

function appCard(app, lang, path, cls = '') {
  const r = to => relTo(path, to);
  return `<a class="app-card reveal ${cls}" href="${r(paths.app(lang, app.slug))}" style="--c:${app.color};--c2:${app.color2}">
          <img class="icon" src="${r(app.icon)}" alt="" width="76" height="76" loading="lazy">
          <span class="go" aria-hidden="true">${icon('arrow')}</span>
          <div>
            <span class="status">${statusLabel(app, lang)}</span>
            <h3>${esc(app.name)}</h3>
          </div>
          <p>${esc(tr(app.oneLiner, lang))}</p>
          <div class="meta">${tr(app.platforms, lang).map(p => `<span class="chip">${esc(p)}</span>`).join('')}</div>
        </a>`;
}

// ---------- home ----------
function home(lang) {
  const path = paths.home(lang);
  const t = ui[lang];
  const h = t.home;
  const body = `
    <section class="story" aria-label="${h.storyLabel}">
      <div class="stage">
        <div class="wrap steps">
          <div class="hud tl">AZ / APPS / LABS — ${site.year}</div>
          ${h.steps.map((s, i) => `<div class="step${i === 0 ? ' first' : ''}">
            <span class="mono">${s.label}</span>
            ${i === 0 ? `<h1>${s.title}</h1>` : `<h2>${s.title}</h2>`}
            <p>${s.text}</p>
            ${i === 0 ? `<div style="display:flex;gap:12px;flex-wrap:wrap;align-items:center">
              <a class="btn primary" href="#apps">${h.cta} ${icon('arrow')}</a>
              <span class="scroll-hint mono"><span class="mouse"></span>${h.scroll}</span>
            </div>` : ''}
          </div>`).join('\n          ')}
          <div class="progress" aria-hidden="true">${h.steps.map(() => '<i></i>').join('')}</div>
          <div class="hud bl">${h.hudLeft}</div>
          <div class="hud br">48.54° N · 12.15° E<br>LANDSHUT, DE</div>
        </div>
      </div>
    </section>

    <section class="block solid top" id="apps">
      <div class="wrap">
        <div class="section-head reveal">
          <span class="mono">${h.appsLabel}</span>
          <h2>${h.appsTitle}</h2>
          <p>${h.appsText}</p>
        </div>
        <div class="app-grid">
        ${apps.map(a => appCard(a, lang, path)).join('\n        ')}
        </div>
      </div>
    </section>

    <section class="block solid">
      <div class="wrap">
        <div class="section-head reveal">
          <span class="mono">${h.principlesLabel}</span>
          <h2>${h.principlesTitle}</h2>
        </div>
        <div class="principles reveal">
          ${h.principles.map(p => `<div>${icon(p.icon)}<h3>${p.title}</h3><p>${p.text}</p></div>`).join('\n          ')}
        </div>
      </div>
    </section>

    <section class="block solid" id="about">
      <div class="wrap about">
        <div class="reveal">
          <span class="mono">${h.aboutLabel}</span>
          <div class="section-head" style="margin-bottom:0"><h2>${h.aboutTitle}</h2></div>
          ${h.aboutText.map(p => `<p>${p}</p>`).join('\n          ')}
        </div>
        <div class="contact-card reveal">
          <span class="mono">${t.contact}</span>
          <h3 style="margin:12px 0 8px;font-size:24px">${h.contactTitle}</h3>
          <p style="color:var(--muted);margin:0 0 20px">${h.contactText}</p>
          <a class="btn primary" href="mailto:${site.email}">${icon('mail')} ${site.email}</a>
        </div>
      </div>
    </section>`;
  const redirect = lang === 'en' ? `
  <script>try{var s=localStorage.getItem('lang');if(!s&&/^de\\b/i.test(navigator.language||'')){location.replace('de/')}}catch(e){}</script>` : '';
  return page({ lang, path, title: h.metaTitle, description: h.metaDescription, body, mode: 'home', iconUrl: 'assets/img/logo-tile.svg', altPath: paths.home(lang === 'en' ? 'de' : 'en'), extraHead: redirect });
}

// ---------- app detail ----------
function appPage(app, lang) {
  const path = paths.app(lang, app.slug);
  const r = to => relTo(path, to);
  const t = ui[lang];
  const L = v => tr(v, lang);
  const cell = v => v === true ? `<span class="yes" role="img" aria-label="${t.yes}"></span>` : v === false ? `<span class="no" role="img" aria-label="${t.no}"></span>` : esc(L(v));

  const galleries = app.galleries.length ? `
    <section class="block solid top" id="screens">
      <div class="wrap">
        <div class="section-head reveal"><span class="mono">${t.screens}</span><h2>${t.screensTitle}</h2></div>
        ${app.galleries.length > 1 ? `<div class="gallery-tabs" role="tablist">${app.galleries.map((g, i) => `<button role="tab" id="t-${g.id}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" aria-controls="g-${g.id}">${esc(L(g.label))}</button>`).join('')}</div>` : ''}
        ${app.galleries.map((g, i) => `<div class="gallery ${g.kind}" id="g-${g.id}" role="tabpanel"${app.galleries.length > 1 ? ` aria-labelledby="t-${g.id}"` : ''}${i ? ' hidden' : ''}>
          ${g.images.map((src, k) => `<button type="button" aria-label="${t.enlarge} ${k + 1}"><img src="${r(src.replace('{lang}', lang))}" alt="${esc(app.name)} – ${esc(L(g.label))} ${k + 1}" loading="lazy"></button>`).join('\n          ')}
        </div>`).join('\n        ')}
      </div>
    </section>` : '';

  const others = apps.filter(a => a.slug !== app.slug);
  const body = `
    <section class="app-hero">
      <div class="wrap">
        <div>
          <div class="title"><img src="${r(app.icon)}" alt="" width="64" height="64"><span class="pill${app.status === 'live' ? '' : ' soon'}"><span class="dot"></span>${statusLabel(app, lang)}</span></div>
          <span class="mono">${esc(L(app.category))}</span>
          <h1>${esc(typeof app.storeTitle === 'object' ? L(app.storeTitle) : app.name)}</h1>
          <p class="tagline">${esc(L(app.tagline))}</p>
          <p class="lead">${esc(L(app.intro))}</p>
          <div class="platforms">${L(app.platforms).map(p => `<span class="chip">${esc(p)}</span>`).join('')}</div>
          <div class="stores">
          ${storeButtons(app, lang)}
          </div>
          <p class="price">${esc(L(app.priceLine))}</p>
        </div>
        <div class="spacer" aria-hidden="true"></div>
      </div>
    </section>
${galleries}
    <section class="block solid${app.galleries.length ? '' : ' top'}" id="features">
      <div class="wrap">
        <div class="section-head reveal"><span class="mono">${t.features}</span><h2>${t.featuresTitle(app.name)}</h2></div>
        <div class="features">
          ${app.features.map(f => `<article class="feature reveal">
            <div class="ic">${icon(f.icon)}</div>
            ${f.pro ? `<span class="tag">Pro</span>` : f.badge ? `<span class="tag">${esc(L(f.badge))}</span>` : ''}
            <h3>${esc(L(f.title))}</h3>
            <p>${esc(L(f.text))}</p>
          </article>`).join('\n          ')}
        </div>
      </div>
    </section>

    <section class="block solid">
      <div class="wrap split">
        <div class="panel reveal">
          <span class="mono">${t.privacy}</span>
          <h3>${esc(L(app.privacy.title))}</h3>
          <ul class="checks">${L(app.privacy.points).map(p => `<li>${esc(p)}</li>`).join('')}</ul>
        </div>
        <div class="panel notice reveal">
          <span class="mono">${t.good}</span>
          <h3>${esc(L(app.notice.title))}</h3>
          <p>${esc(L(app.notice.text))}</p>
        </div>
      </div>
    </section>

    <section class="block solid" id="pro">
      <div class="wrap">
        <div class="section-head reveal"><span class="mono">${t.pricing}</span><h2>${t.compareTitle}</h2></div>
        <div class="reveal table-scroll" tabindex="0" role="region" aria-label="${t.compareTitle}">
          <table class="compare">
            <thead><tr><th scope="col"><span class="sr-only">${lang === 'de' ? 'Funktion' : 'Feature'}</span></th><th scope="col">${t.free}</th><th scope="col" class="pro">${esc(app.compare.proName)}<small>${esc(L(app.compare.proPrice))}</small></th></tr></thead>
            <tbody>
              ${app.compare.rows.map(row => `<tr><td>${esc(L(row.label))}</td><td>${cell(row.free)}</td><td class="pro">${cell(row.pro)}</td></tr>`).join('\n              ')}
            </tbody>
          </table>
        </div>
        <p class="compare-note">${esc(L(app.compare.note))}</p>
      </div>
    </section>

    <section class="block solid" id="faq">
      <div class="wrap">
        <div class="section-head reveal"><span class="mono">FAQ</span><h2>${t.faqTitle}</h2></div>
        <div class="faq">
          ${app.faq.map(f => `<details class="reveal"><summary>${esc(L(f.q))}</summary><p>${esc(L(f.a))}</p></details>`).join('\n          ')}
        </div>
        <p class="small-print">
          ${hasAppPrivacy(app.slug) ? `<a href="${relTo(path, paths.appPrivacy(app.slug))}">${t.appPrivacy(app.name)}</a> · ` : app.privacyUrl ? `<a href="${esc(app.privacyUrl)}" rel="noopener">${t.appPrivacy(app.name)}</a> · ` : ''}${hasAppTerms(app.slug) ? `<a href="${relTo(path, paths.appTerms(app.slug))}">${t.appTerms(app.name)}</a> · ` : ''}${t.support}: <a href="mailto:${site.email}">${site.email}</a>
          ${app.credits ? `<br>${esc(L(app.credits))}` : ''}
        </p>
      </div>
    </section>

    <section class="block solid">
      <div class="wrap">
        <div class="section-head reveal"><span class="mono">${t.moreApps}</span><h2>${t.moreTitle}</h2></div>
        <div class="app-grid">
        ${others.map(a => appCard(a, lang, path)).join('\n        ')}
        </div>
      </div>
    </section>
  <dialog class="lightbox" aria-label="${t.screens}"><button type="button" aria-label="${t.close}">×</button><img alt=""></dialog>`;

  return page({
    lang, path, title: `${L(app.storeTitle)} · AZ Apps Labs`, description: L(app.oneLiner), body,
    mode: 'app', iconUrl: app.icon, theme: app, altPath: paths.app(lang === 'en' ? 'de' : 'en', app.slug),
  });
}

// ---------- legal ----------
function legalPage(lang, kind) {
  const path = kind === 'privacy' ? paths.privacy(lang) : paths.imprint();
  const L = legal[kind][lang];
  const alt = kind === 'privacy' ? paths.privacy(lang === 'en' ? 'de' : 'en') : null;
  const body = `
    <section class="legal">
      <div class="wrap">
        <h1>${L.title}</h1>
${L.html}
      </div>
    </section>`;
  return page({ lang, path, title: `${L.title} · AZ Apps Labs`, description: L.title, body, altPath: alt });
}


// ---------- per-app privacy policies (bilingual, one URL per app for the stores) ----------
function appPrivacyPage(app) {
  const path = paths.appPrivacy(app.slug);
  const html = readFileSync(join(dirname(fileURLToPath(import.meta.url)), 'src', 'privacy', `${app.slug}.html`), 'utf8');
  const deFirst = html.indexOf('id="de"') < html.indexOf('id="en"');
  const links = deFirst ? '<a href="#de">Deutsch</a> · <a href="#en">English</a>' : '<a href="#en">English</a> · <a href="#de">Deutsch</a>';
  const body = `
    <section class="legal">
      <div class="wrap">
        <h1 class="pp-title">${esc(app.name)} – ${deFirst ? 'Datenschutzerklärung / Privacy Policy' : 'Privacy Policy / Datenschutzerklärung'}</h1>
        <p class="legal-nav">${links}${app.noPage ? '' : ` · <a href="${relTo(path, paths.app(deFirst ? 'de' : 'en', app.slug))}">${esc(app.name)}</a>`}</p>
${html}
      </div>
    </section>`;
  return page({ lang: deFirst ? 'de' : 'en', path, title: `${app.name} – Privacy Policy / Datenschutzerklärung · AZ Apps Labs`,
    description: `Privacy policy of ${app.name} · Datenschutzerklärung von ${app.name}`, body, langAnchors: true });
}

// ---------- data processing agreements (bilingual, linked from the apps) ----------
function agreementPage({ file, app, version }) {
  const path = paths.agreement(app.slug, version);
  const title = `${app.name} – Auftragsverarbeitung / Data processing`;
  const body = `
    <section class="legal">
      <div class="wrap">
        <h1 class="pp-title">${esc(title)}</h1>
        <p class="legal-nav"><a href="#de">Deutsch</a> · <a href="#en">English</a> · <a href="${relTo(path, paths.appPrivacy(app.slug))}">${esc(app.name)}: Datenschutz / Privacy</a></p>
${readFileSync(join(dirname(fileURLToPath(import.meta.url)), 'src', 'agreements', file), 'utf8')}
      </div>
    </section>`;
  return page({ lang: 'de', path, title: `${title} · AZ Apps Labs`, description: `Vertrag zur Auftragsverarbeitung für ${app.name} · Data processing agreement for ${app.name}`, body, langAnchors: true });
}

// ---------- per-app licence terms (bilingual, linked from the stores) ----------
function appTermsPage(app) {
  const path = paths.appTerms(app.slug);
  const html = readFileSync(join(dirname(fileURLToPath(import.meta.url)), 'src', 'terms', `${app.slug}.html`), 'utf8');
  const body = `
    <section class="legal">
      <div class="wrap">
        <h1 class="pp-title">${esc(app.name)} – Lizenzbedingungen / Licence terms</h1>
        <p class="legal-nav"><a href="#de">Deutsch</a> · <a href="#en">English</a> · <a href="${relTo(path, paths.app('de', app.slug))}">${esc(app.name)}</a></p>
${html}
      </div>
    </section>`;
  return page({ lang: 'de', path, title: `${app.name} – Lizenzbedingungen / Licence terms · AZ Apps Labs`,
    description: `Lizenzbedingungen von ${app.name} · Licence terms of ${app.name}`, body, langAnchors: true });
}

// ---------- write ----------
function write(path, html) {
  const file = join(OUT, path, 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
  console.log('  ', join(path, 'index.html'));
}
console.log('Building into docs/ …');
for (const lang of LANGS) {
  write(paths.home(lang), home(lang));
  for (const a of apps) write(paths.app(lang, a.slug), appPage(a, lang));
  write(paths.privacy(lang), legalPage(lang, 'privacy'));
}
write(paths.imprint(), legalPage('de', 'imprint'));
for (const a of [...apps, ...privacyOnly]) if (hasAppPrivacy(a.slug)) write(paths.appPrivacy(a.slug), appPrivacyPage(a));
for (const a of apps) if (hasAppTerms(a.slug)) write(paths.appTerms(a.slug), appTermsPage(a));
for (const a of agreements) write(paths.agreement(a.app.slug, a.version), agreementPage(a));
for (const [from, to] of Object.entries(moved)) write(from, `<!doctype html>\n<meta charset="utf-8">\n<title>AZ Apps Labs</title>\n<link rel="canonical" href="/${to}">\n<meta http-equiv="refresh" content="0; url=/${to}">\n<a href="/${to}">azappslabs.com/${to}</a>\n`);
writeFileSync(join(OUT, '.nojekyll'), '');
if (site.domain) writeFileSync(join(OUT, 'CNAME'), site.domain + '\n');
writeFileSync(join(OUT, '404.html'), page({ lang: 'en', path: '', base: site.domain ? '/' : '', title: 'Not found · AZ Apps Labs', description: 'Page not found',
  body: `<section class="legal"><div class="wrap"><h1>Page not found</h1><p>This page does not exist. <a href="./">Back to the start page</a> · <a href="./de/">Zur Startseite</a></p></div></section>` }));
if (site.url) {
  const base = site.url.replace(/\/$/, '');
  const urls = [];
  for (const lang of LANGS) { urls.push(paths.home(lang)); apps.forEach(a => urls.push(paths.app(lang, a.slug))); urls.push(paths.privacy(lang)); }
  urls.push(paths.imprint());
  apps.forEach(a => { if (hasAppPrivacy(a.slug)) urls.push(paths.appPrivacy(a.slug)); });
  apps.forEach(a => { if (hasAppTerms(a.slug)) urls.push(paths.appTerms(a.slug)); });
  writeFileSync(join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `  <url><loc>${base}/${u}</loc></url>`).join('\n')}\n</urlset>\n`);
  writeFileSync(join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${base}/sitemap.xml\n`);
}
console.log('Done.');
