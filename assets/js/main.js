(function () {
  'use strict';

  const D = window.PORTFOLIO;
  const I18N = window.I18N;
  if (!D || !I18N) return;

  const root = document.documentElement;
  const params = new URLSearchParams(location.search);
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  const store = {
    get(key) { try { return localStorage.getItem(key); } catch (e) { return null; } },
    set(key, value) { try { localStorage.setItem(key, value); } catch (e) { /* storage unavailable */ } }
  };

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ));
  const repoUrl = (name) => `https://github.com/${D.profile.github}/${name}`;
  const ext = 'target="_blank" rel="noopener"';

  /* ------------------------------------------------------------------ icons */
  const ICONS = {
    github: '<svg class="fill" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>',
    linkedin: '<svg class="fill" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 7 8.5 6 8.5-6"/></svg>',
    download: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m0 0-4-4m4 4 4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></svg>',
    file: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>',
    server: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.5h.01M7 16.5h.01"/></svg>',
    activity: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h4l3-8 4 16 3-8h4"/></svg>',
    home: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/><path d="M10 20v-6h4v6"/></svg>',
    tablet: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="2" width="16" height="20" rx="2.5"/><path d="M11 18h2"/></svg>',
    wrench: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
    resume: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1L3.5 8.5"/><path d="M3.5 3.5v5h5"/><path d="m10 9 5 3-5 3z"/></svg>',
    crown: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 8 4.5 4L12 5l4.5 7L21 8l-2 11H5z"/></svg>'
  };

  /* --------------------------------------------------------------- language */
  function pickLang() {
    const q = params.get('lang');
    if (q === 'tr' || q === 'en') return q;
    const saved = store.get('lang');
    if (saved === 'tr' || saved === 'en') return saved;
    return (navigator.language || '').toLowerCase().startsWith('tr') ? 'tr' : 'en';
  }
  let lang = pickLang();

  function t(key) {
    const v = I18N[lang] && I18N[lang][key];
    if (v != null) return v;
    return I18N.en[key] != null ? I18N.en[key] : key;
  }
  // Picks the current language from { en, tr }; strings and arrays pass through.
  function L(v) {
    if (v && typeof v === 'object' && !Array.isArray(v)) return v[lang] != null ? v[lang] : v.en;
    return v;
  }

  /* ------------------------------------------------------------------ theme */
  const mqDark = window.matchMedia('(prefers-color-scheme: dark)');
  const isDark = () => {
    const forced = root.getAttribute('data-theme');
    return forced ? forced === 'dark' : mqDark.matches;
  };
  function syncThemeUi() {
    const btn = $('#theme-toggle');
    if (btn) btn.setAttribute('aria-label', t(isDark() ? 'theme.toLight' : 'theme.toDark'));
    if (root.hasAttribute('data-theme')) {
      const bg = getComputedStyle(root).getPropertyValue('--bg').trim();
      $$('meta[name="theme-color"]').forEach((m) => m.setAttribute('content', bg));
    }
  }

  /* ------------------------------------------------------------ static text */
  function applyStatic() {
    root.lang = lang;
    document.title = t('meta.title');
    const desc = $('meta[name="description"]');
    if (desc) desc.setAttribute('content', t('meta.description'));

    $$('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
    $$('[data-i18n-attr]').forEach((el) => {
      el.dataset.i18nAttr.split(';').forEach((pair) => {
        const [attr, key] = pair.split(':');
        if (attr && key) el.setAttribute(attr.trim(), t(key.trim()));
      });
    });
    $$('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));

    const cv = L(D.profile.cv);
    $$('[data-cv]').forEach((a) => {
      a.hidden = !cv;
      if (cv) { a.href = cv; a.setAttribute('download', ''); }
    });

    $('#focus-list').innerHTML = L(D.focus).map((f) => `<li>${esc(f)}</li>`).join('');
    syncThemeUi();
  }

  /* ---------------------------------------------------------------- filters */
  let activeCat = 'all';

  function renderFilters() {
    const counts = {};
    D.projects.forEach((p) => p.cats.forEach((c) => { counts[c] = (counts[c] || 0) + 1; }));
    const items = [{ id: 'all', label: t('filter.all'), n: D.projects.length }].concat(
      D.categories.filter((c) => counts[c.id]).map((c) => ({ id: c.id, label: L(c.label), n: counts[c.id] }))
    );
    $('#filters').innerHTML = items.map((c) =>
      `<button type="button" class="chip" data-cat="${c.id}" aria-pressed="${c.id === activeCat}">` +
      `${esc(c.label)}<span class="chip__count">${c.n}</span></button>`
    ).join('');
  }

  function applyFilter() {
    $$('#filters [data-cat]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.cat === activeCat)));
    $$('#project-grid .card').forEach((card) => {
      card.hidden = activeCat !== 'all' && !card.dataset.cats.split(' ').includes(activeCat);
    });
  }

  /* --------------------------------------------------------------- diagrams */
  const DIAGRAMS = {
    // STM32F407 with its sensors, drawn from the hardware table of the repository.
    stm32() {
      let grid = '';
      for (let x = 24; x < 480; x += 24) grid += `M${x} 0V300`;
      for (let y = 24; y < 300; y += 24) grid += `M0 ${y}H480`;

      const left = [['ADXL345', 'accel 0x53'], ['ITG3200', 'gyro 0x68'], ['HMC5883L', 'mag 0x1E'], ['BME280', 'baro 0x76'], ['INA226', 'power 0x40']];
      const right = [['GPS', 'USART3 · NMEA', 80, 'in'], ['Pitot ADC', 'GPIO · 24-bit', 140, 'in'], ['Telemetry', 'USART2 · 9600', 200, 'out']];

      let s = `<svg viewBox="0 0 480 300" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${esc(t('diagram.label'))}">`;
      s += '<defs><marker id="dg-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path class="dg-dot" d="M0 0 8 4 0 8z"/></marker></defs>';
      s += `<path class="dg-grid" d="${grid}"/>`;

      s += '<path class="dg-wire" d="M144 40V240M144 140H176"/>';
      s += '<text class="dg-bus" x="144" y="29" text-anchor="middle">I²C2</text>';
      left.forEach(([name, sub], i) => {
        const y = 22 + i * 50;
        const cy = y + 18;
        s += `<rect class="dg-box" x="12" y="${y}" width="112" height="36" rx="7"/>`;
        s += `<text class="dg-name" x="22" y="${y + 16}">${name}</text><text class="dg-sub" x="22" y="${y + 29}">${sub}</text>`;
        s += `<path class="dg-wire" d="M124 ${cy}H144"/><circle class="dg-dot" cx="144" cy="${cy}" r="2.6"/>`;
      });

      for (let i = 0; i < 7; i++) {
        const py = 80 + i * 20;
        s += `<rect class="dg-pin" x="176" y="${py - 2}" width="8" height="4" rx="1"/><rect class="dg-pin" x="304" y="${py - 2}" width="8" height="4" rx="1"/>`;
      }
      s += '<rect class="dg-chip" x="184" y="64" width="120" height="152" rx="8"/>';
      s += '<circle cx="198" cy="78" r="3" fill="#b7aee0" stroke="none" opacity=".6"/>';
      s += '<text class="dg-chip-name" x="244" y="134" text-anchor="middle">STM32F407</text>';
      s += '<text class="dg-chip-sub" x="244" y="152" text-anchor="middle">Cortex-M4</text>';
      s += '<text class="dg-chip-sub" x="244" y="167" text-anchor="middle">168 MHz</text>';

      right.forEach(([name, sub, cy, dir]) => {
        const y = cy - 20;
        s += `<rect class="dg-box" x="352" y="${y}" width="116" height="40" rx="7"/>`;
        s += `<text class="dg-name" x="362" y="${y + 17}">${name}</text><text class="dg-sub" x="362" y="${y + 31}">${sub}</text>`;
        s += dir === 'in'
          ? `<path class="dg-wire" d="M352 ${cy}H315" marker-end="url(#dg-arrow)"/>`
          : `<path class="dg-wire" d="M312 ${cy}H349" marker-end="url(#dg-arrow)"/>`;
      });

      s += `<text class="dg-note" x="240" y="287" text-anchor="middle">${esc(t('diagram.note'))}</text>`;
      return s + '</svg>';
    }
  };

  /* --------------------------------------------------------------- projects */
  function mediaHtml(p) {
    const m = p.media || {};
    const badge = p.status === 'progress' ? `<span class="badge">${esc(t('card.progress'))}</span>` : '';
    const href = repoUrl(p.repo);

    if (m.type === 'video') {
      return `<div class="card__media card__media--video">` +
        `<div class="vlabels" aria-hidden="true"><span>${esc(t('video.raw'))}</span><span>${esc(t('video.stable'))}</span></div>` +
        `<video src="${esc(m.src)}" poster="${esc(m.poster)}" width="600" height="168" muted loop playsinline preload="none" aria-label="${esc(t('video.label'))}"></video>` +
        `${badge}</div>`;
    }
    if (m.type === 'diagram' && DIAGRAMS[m.id]) {
      return `<a class="card__media card__media--diagram" href="${href}" ${ext} tabindex="-1" aria-hidden="true">${DIAGRAMS[m.id]()}${badge}</a>`;
    }
    return `<a class="card__media" href="${href}" ${ext} tabindex="-1" aria-hidden="true">` +
      `<img src="${esc(m.src)}" alt="${esc(L(m.alt) || '')}" width="960" height="600" loading="lazy" decoding="async">${badge}</a>`;
  }

  function projectCard(p) {
    const href = repoUrl(p.repo);
    const links = [`<a class="link link--primary" href="${href}" ${ext}>${ICONS.github}${esc(t('card.code'))}</a>`]
      .concat((p.links || []).map((l) =>
        `<a class="link" href="${esc(L(l.href))}" ${ext}>${ICONS[l.icon] || ICONS.arrow}${esc(t(l.label))}</a>`
      ));
    return `<article class="card" data-cats="${p.cats.join(' ')}">` +
      mediaHtml(p) +
      '<div class="card__body">' +
      `<p class="card__context">${esc(L(p.context))}</p>` +
      `<h3 class="card__title"><a href="${href}" ${ext}>${esc(L(p.title))}</a></h3>` +
      `<p class="card__desc">${esc(L(p.desc))}</p>` +
      `<ul class="points">${L(p.points).map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` +
      `<ul class="tags">${p.tags.map((x) => `<li class="tag">${esc(x)}</li>`).join('')}</ul>` +
      `<div class="card__links">${links.join('')}</div>` +
      '</div></article>';
  }

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let videoObserver = null;

  // Demo videos play only while visible, and never on their own with reduced motion.
  function setupVideos() {
    const videos = $$('.card__media--video video');
    if (videoObserver) videoObserver.disconnect();
    if (reduceMotion.matches) {
      videos.forEach((v) => { v.controls = true; v.preload = 'metadata'; });
      return;
    }
    if (!('IntersectionObserver' in window)) {
      videos.forEach((v) => { v.autoplay = true; v.play().catch(() => {}); });
      return;
    }
    videoObserver = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) e.target.play().catch(() => {});
        else e.target.pause();
      });
    }, { threshold: 0.3 });
    videos.forEach((v) => videoObserver.observe(v));
  }

  function renderProjects() {
    $('#project-grid').innerHTML = D.projects.map(projectCard).join('');
    applyFilter();
    setupVideos();
  }

  /* --------------------------------------------------------------- software */
  function softwareCard(s) {
    const href = repoUrl(s.repo);
    const icon = s.icon && s.icon.img
      ? `<img src="${esc(s.icon.img)}" alt="" width="44" height="44" loading="lazy">`
      : (ICONS[s.icon && s.icon.svg] || ICONS.server);
    return '<article class="scard">' +
      '<div class="scard__head">' +
      `<span class="scard__icon" aria-hidden="true">${icon}</span>` +
      `<div><h3 class="scard__title"><a href="${href}" ${ext}>${esc(s.title)}</a></h3>` +
      `<p class="scard__meta">${esc(L(s.meta))}</p></div>` +
      '</div>' +
      `<p class="scard__desc">${esc(L(s.desc))}</p>` +
      `<ul class="tags">${s.tags.map((x) => `<li class="tag">${esc(x)}</li>`).join('')}</ul>` +
      `<div class="scard__foot"><a class="link link--primary" href="${href}" ${ext}>${ICONS.github}<span>${esc(s.repo)}</span></a></div>` +
      '</article>';
  }

  function renderSoftware() {
    $('#software-grid').innerHTML = D.software.map(softwareCard).join('');
  }

  /* ------------------------------------------------- live GitHub repository list */
  let liveRepos = null;

  function renderMore() {
    const wrap = $('#more');
    if (!liveRepos) { wrap.hidden = true; return; }
    const me = D.profile.github.toLowerCase();
    const known = new Set(D.projects.concat(D.software).map((p) => p.repo.toLowerCase()));
    const extra = liveRepos.filter((r) => {
      const n = r.name.toLowerCase();
      return !r.fork && !r.archived && !known.has(n) && n !== me && n !== `${me}.github.io` &&
        /^https:\/\/github\.com\//.test(r.html_url);
    });
    if (!extra.length) { wrap.hidden = true; return; }

    const fmt = new Intl.DateTimeFormat(lang === 'tr' ? 'tr-TR' : 'en-GB', { month: 'short', year: 'numeric' });
    $('#repo-list').innerHTML = extra.map((r) =>
      `<a class="repo" href="${esc(r.html_url)}" ${ext}>` +
      `<span class="repo__name">${esc(r.name)}</span>` +
      (r.description ? `<span class="repo__desc">${esc(r.description)}</span>` : '') +
      '<span class="repo__meta">' +
      (r.language ? `<span>${esc(r.language)}</span>` : '') +
      `<span>${esc(t('more.updated'))}: ${esc(fmt.format(new Date(r.pushed_at)))}</span>` +
      '</span></a>'
    ).join('');
    wrap.hidden = false;
  }

  function updateReadouts() {
    const pad = (n) => String(n).padStart(2, '0');
    const set = (key, value) => { const el = $(`[data-readout="${key}"]`); if (el) el.textContent = pad(value); };
    set('hw', D.projects.length);
    set('sw', D.software.length);
    set('repos', liveRepos ? liveRepos.length : D.profile.publicRepos);
  }

  async function loadRepos() {
    const key = 'gh-repos-v1';
    let data = null;
    try {
      const cached = JSON.parse(sessionStorage.getItem(key) || 'null');
      if (cached && Date.now() - cached.t < 60 * 60 * 1000) data = cached.d;
    } catch (e) { /* storage unavailable */ }

    if (!data) {
      try {
        const res = await fetch(`https://api.github.com/users/${D.profile.github}/repos?per_page=100&sort=pushed`, {
          headers: { Accept: 'application/vnd.github+json' }
        });
        if (!res.ok) return;
        data = (await res.json()).map((r) => ({
          name: r.name, description: r.description, html_url: r.html_url, language: r.language,
          pushed_at: r.pushed_at, fork: r.fork, archived: r.archived
        }));
        try { sessionStorage.setItem(key, JSON.stringify({ t: Date.now(), d: data })); } catch (e) { /* ignore */ }
      } catch (e) {
        return; // offline or rate-limited: the curated content is already on the page
      }
    }
    liveRepos = data;
    renderMore();
    updateReadouts();
  }

  /* ------------------------------------------------------- skills, about, contact */
  function renderSkills() {
    $('#skills-grid').innerHTML = D.skills.map((g) =>
      '<div class="skill">' +
      `<div class="skill__head"><span class="skill__ref" aria-hidden="true">${esc(g.ref)}</span>` +
      `<h3 class="skill__title">${esc(L(g.title))}</h3></div>` +
      `<ul class="tags">${L(g.items).map((x) => `<li class="tag">${esc(x)}</li>`).join('')}</ul>` +
      '</div>'
    ).join('');
  }

  function renderAbout() {
    $('#about-text').innerHTML = L(D.about).map((p) => `<p>${esc(p)}</p>`).join('');
    $('#now-list').innerHTML = D.now.map((n) => `<li><strong>${esc(L(n.title))}</strong>${esc(L(n.text))}</li>`).join('');
    $('#interests').innerHTML = L(D.interests).map((x) => `<li class="tag">${esc(x)}</li>`).join('');
  }

  function renderContact() {
    const p = D.profile;
    const items = [
      `<a class="btn btn--primary" href="https://github.com/${esc(p.github)}" ${ext}>${ICONS.github}<span>github.com/${esc(p.github)}</span></a>`,
      `<a class="btn" href="${esc(p.linkedin)}" ${ext}>${ICONS.linkedin}<span>${esc(p.linkedinLabel)}</span></a>`
    ];
    if (p.email) items.push(`<a class="btn" href="mailto:${esc(p.email)}">${ICONS.mail}<span>${esc(p.email)}</span></a>`);
    const cv = L(p.cv);
    if (cv) items.push(`<a class="btn" href="${esc(cv)}" download>${ICONS.download}<span>${esc(t('contact.cv'))}</span></a>`);
    $('#contact-links').innerHTML = items.join('');
  }

  /* ------------------------------------------------------------- oscilloscope */
  function drawScope() {
    const grid = $('#scope-grid');
    if (!grid) return;
    let lines = '';
    let ticks = '';
    for (let x = 40; x < 400; x += 40) if (x !== 200) lines += `M${x} 0V240`;
    for (let y = 40; y < 240; y += 40) if (y !== 120) lines += `M0 ${y}H400`;
    for (let x = 8; x < 400; x += 8) ticks += `M${x} 117V123`;
    for (let y = 8; y < 240; y += 8) ticks += `M197 ${y}H203`;
    grid.innerHTML = `<path class="grid-line" d="${lines}"/><path class="grid-axis" d="M200 0V240M0 120H400"/><path class="grid-tick" d="${ticks}"/>`;

    // CH1: square wave. CH2: the same wave through an RC low-pass filter.
    // Both repeat every P units, so scrolling by P loops seamlessly.
    const P = 80;
    const W = 400 + P;
    let d1 = 'M0 96V36';
    for (let x = 0; x < W; x += P) d1 += `H${x + P / 2}V96H${x + P}V36`;

    const tau = 16;
    const a = Math.exp(-(P / 2) / tau);
    const hi = 1 / (1 + a);
    const lo = a / (1 + a);
    const pts = [];
    for (let x = 0; x <= W; x += 2) {
      const ph = x % P;
      const v = ph < P / 2 ? 1 - (1 - lo) * Math.exp(-ph / tau) : hi * Math.exp(-(ph - P / 2) / tau);
      pts.push(`${x} ${(214 - v * 64).toFixed(1)}`);
    }
    $('#trace-1').setAttribute('d', d1);
    $('#trace-2').setAttribute('d', `M${pts.join('L')}`);
  }

  /* --------------------------------------------------------------- navigation */
  function setupNav() {
    const nav = $('#nav');
    const links = $('#nav-links');
    const menuBtn = $('#menu-toggle');

    const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const setMenu = (open) => {
      links.classList.toggle('is-open', open);
      menuBtn.setAttribute('aria-expanded', String(open));
    };
    menuBtn.addEventListener('click', () => setMenu(!links.classList.contains('is-open')));
    links.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('click', (e) => {
      if (links.classList.contains('is-open') && !nav.contains(e.target)) setMenu(false);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && links.classList.contains('is-open')) { setMenu(false); menuBtn.focus(); }
    });

    // Highlight the section currently in view.
    if ('IntersectionObserver' in window) {
      const map = new Map();
      $$('.nav__links a[href^="#"]').forEach((a) => {
        const section = $(a.getAttribute('href'));
        if (section) map.set(section, a);
      });
      const spy = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          map.forEach((a) => a.classList.remove('is-active'));
          map.get(e.target).classList.add('is-active');
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      map.forEach((_, section) => spy.observe(section));
    }
  }

  /* ---------------------------------------------------------------- controls */
  function setupControls() {
    $('#filters').addEventListener('click', (e) => {
      const b = e.target.closest('[data-cat]');
      if (!b) return;
      activeCat = b.dataset.cat;
      applyFilter();
    });

    $$('[data-lang]').forEach((b) => b.addEventListener('click', () => {
      if (b.dataset.lang === lang) return;
      lang = b.dataset.lang;
      store.set('lang', lang);
      if (params.has('lang')) {
        params.set('lang', lang);
        history.replaceState(null, '', `?${params.toString()}${location.hash}`);
      }
      render();
    }));

    $('#theme-toggle').addEventListener('click', () => {
      const next = isDark() ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      store.set('theme', next);
      syncThemeUi();
    });
    if (mqDark.addEventListener) mqDark.addEventListener('change', syncThemeUi);
  }

  /* -------------------------------------------------------------------- boot */
  function render() {
    applyStatic();
    renderFilters();
    renderProjects();
    renderSoftware();
    renderMore();
    renderSkills();
    renderAbout();
    renderContact();
    updateReadouts();
  }

  $('#year').textContent = String(new Date().getFullYear());
  drawScope();
  render();
  setupNav();
  setupControls();
  loadRepos();
})();
