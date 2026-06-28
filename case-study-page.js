// case-study-page.js — long-form case study page renderer.
// Reads window.PORTFOLIO, the ?id= URL param, and renders a single
// scrolling case study in the spirit of a classic UX case-study layout.

(function () {
  const { PROJECTS } = window.PORTFOLIO;
  const byId = Object.fromEntries(PROJECTS.map(p => [p.id, p]));

  const params = new URLSearchParams(location.search);
  let lang = params.get('lang') === 'he' ? 'he' : 'en';
  const id = params.get('id') || 'stor1';
  const project = byId[id] || PROJECTS[0];

  const root = document.getElementById('cs-root');

  function l(obj) {
    if (obj == null) return '';
    if (typeof obj === 'string') return obj;
    return obj[lang] || obj.en || '';
  }
  const t = (en, he) => (lang === 'he' ? he : en);

  // ─── Section helpers ───
  function eyebrow(label) {
    return `<span class="cs2-eyebrow">${l(label)}</span>`;
  }

  function heroBlock(p) {
    const cs = p.caseStudy;
    const img = cs?.hero?.image;
    const year = cs?.hero?.year || (p.meta.match(/\d{4}(?:[–-]\d{2,4})?/) || [''])[0];

    // Engagement pills (always available from base fields)
    const engagement = [year, l(p.role), l(p.duration), l(p.platform)]
      .filter(Boolean)
      .map(v => `<span class="cs2-pill">${v}</span>`).join('');

    // Overview narrative — rich case study, else fall back to the summary.
    const paras = cs?.hero?.overview
      ? (cs.hero.overview[lang] || cs.hero.overview.en).map((para, i) =>
          `<p class="${i === 0 ? 'cs2-lead' : ''}">${para}</p>`).join('')
      : `<p class="cs2-lead">${l(p.summary)}</p>`;

    // Detail groups — either an explicit list of {label, items}, or the
    // legacy Engagement + Focus pair derived from base fields.
    let groupsHtml;
    if (cs?.hero?.groups) {
      groupsHtml = cs.hero.groups.map(g => `
        <div class="cs2-group">
          <p class="cs2-group-label">${l(g.label)}</p>
          <div class="cs2-pills">${g.items.map(it => `<span class="cs2-pill">${l(it)}</span>`).join('')}</div>
        </div>`).join('');
    } else {
      const focus = cs?.hero?.focus
        ? `<div class="cs2-group">
             <p class="cs2-group-label">${t('Focus Areas', 'תחומי מיקוד')}</p>
             <div class="cs2-pills">${cs.hero.focus.map(f => `<span class="cs2-pill">${l(f)}</span>`).join('')}</div>
           </div>`
        : '';
      groupsHtml = `
        <div class="cs2-group">
          <p class="cs2-group-label">${t('Engagement', 'מעורבות')}</p>
          <div class="cs2-pills">${engagement}</div>
        </div>
        ${focus}`;
    }

    return `
      <header class="cs2-hero">
        <div class="cs2-hero-media cs2-wrap">
          <div class="cs2-hero-frame">
            ${img
              ? `<img src="${img}" alt="${l(p.title)}" class="cs2-hero-img" />`
              : `<image-slot id="cs-${p.id}-hero" shape="rounded" radius="12" placeholder="${t('Drop a hero image', 'גרור תמונת נושא')}" style="display:block;width:100%;height:100%;"></image-slot>`}
            <canvas class="cs2-hero-wave" aria-hidden="true"></canvas>
          </div>
          ${cs?.confidential ? `<p class="cs2-confidential">${l(cs.confidential)}</p>` : ''}
        </div>
        <div class="cs2-hero-titles">
          <span class="cs2-eyebrow">${l(p.tag)}</span>
          <h1 class="cs2-h1">${l(p.title)}</h1>
          ${p.subtitle ? `<p class="cs2-hero-subtitle">${l(p.subtitle)}</p>` : ''}
        </div>
        <div class="cs2-wrap cs2-overview-grid">
          <div class="cs2-overview-text">${paras}</div>
          <div class="cs2-groups">${groupsHtml}</div>
        </div>
      </header>`;
  }

  // ─── Flexible content blocks ───
  function proseParas(body, leadStyle) {
    let arr = Array.isArray(body) ? body : [body];
    // Expand \n within individual strings into separate paragraphs
    arr = arr.flatMap(p => {
      const s = typeof p === 'string' ? p : (p && p[lang]) || (p && p.en) || '';
      return s.includes('\\n') ? s.split('\\n').map(t => t.trim()).filter(Boolean) : [p];
    });
    return arr.map((para, i) => {
      const content = typeof para === 'string' ? para : l(para);
      // Pass block-level HTML through without wrapping in <p>
      if (/^<(ul|ol|div|blockquote|table|h[1-6])/i.test(content.trim())) return content;
      return `<p class="${i === 0 ? 'cs2-lead' : ''}"${i === 0 && leadStyle ? ` style="${leadStyle}"` : ''}>${content}</p>`;
    }).join('');
  }

  function embedBlock(embed) {
    if (!embed) return '';
    if (embed.variant === 'phone') {
      const w = embed.width || 452;
      const h = embed.height || 923;
      return `
        <div class="cs2-embed-phone-wrap">
          <div class="cs2-embed-phone" style="width:${w}px;height:${h}px;">
            <iframe src="${embed.src}" title="${t('Interactive prototype', 'אב-טיפוס אינטראקטיבי')}"
              width="${w}" height="${h}" allowfullscreen loading="lazy"></iframe>
          </div>
          ${embed.caption ? `<p class="cs2-embed-cap">${l(embed.caption)}</p>` : ''}
        </div>`;
    }
    return `
      <div class="cs2-embed-bleed">
        <div class="cs2-embed">
          <iframe src="${embed.src}" title="${t('Interactive prototype', 'אב-טיפוס אינטראקטיבי')}"
            width="1920" height="1000" allowfullscreen loading="lazy"></iframe>
        </div>
        ${embed.caption ? `<p class="cs2-embed-cap">${l(embed.caption)}</p>` : ''}
      </div>`;
  }

  function screensBlock(screens) {
    if (!screens || !screens.length) return '';
    const rows = screens.map((sc, i) => `
      <div class="cs2-screen ${i % 2 ? 'cs2-screen-rev' : ''}">
        <div class="cs2-screen-text">
          <span class="cs2-screen-num">${String(i + 1).padStart(2, '0')}</span>
          <h3>${l(sc.title)}</h3>
          <p>${l(sc.desc)}</p>
        </div>
        <div class="cs2-screen-media">
          <image-slot id="${sc.slot}" shape="rounded" radius="10"
            placeholder="${t('Redacted — drop screen', 'מצונזר — גרור מסך')}"
            style="display:block;width:100%;aspect-ratio:16/10;"></image-slot>
        </div>
      </div>`).join('');
    return `<div class="cs2-wrap"><div class="cs2-screens">${rows}</div></div>`;
  }

  function galleryFigure(items, style, bare, wrapperStyle) {
    const slides = items.map((it, idx) => `
      <div class="cs2-gallery-slide"${idx === 0 ? ' data-active' : ''}>
        <image-slot id="${it.id}" shape="rounded" radius="12" fit="cover"
          ${it.src ? `src="${it.src}"` : ''}
          placeholder="${t('Drop image', 'גרור תמונה')}"
          style="display:block;width:100%;height:100%;"></image-slot>
      </div>`).join('');
    const dots = items.map((_, idx) =>
      `<button class="cs2-gallery-dot"${idx === 0 ? ' data-active' : ''} aria-label="Slide ${idx + 1}"></button>`
    ).join('');
    return `<div class="${bare ? 'cs2-gallery-standalone' : 'cs2-statement-figure'}"${wrapperStyle ? ` style="${wrapperStyle}"` : ''}>
      <div class="cs2-gallery" data-gallery${style ? ` style="${style}"` : ''}>
        ${slides}
        ${items.length > 1 ? `<button class="cs2-gallery-arrow" data-dir="-1" aria-label="Previous slide">&#8249;</button>
        <button class="cs2-gallery-arrow cs2-gallery-arrow-next" data-dir="1" aria-label="Next slide">&#8250;</button>` : ''}
        <div class="cs2-gallery-dots">${dots}</div>
      </div>
    </div>`;
  }

  function initGalleries() {
    document.querySelectorAll('[data-gallery]').forEach(g => {
      const slides = Array.from(g.querySelectorAll('.cs2-gallery-slide'));
      const dots = Array.from(g.querySelectorAll('.cs2-gallery-dot'));
      if (slides.length < 2) return;
      let i = slides.findIndex(s => s.hasAttribute('data-active'));
      if (i < 0) i = 0;
      const show = (n) => {
        i = (n + slides.length) % slides.length;
        slides.forEach((s, k) => s.toggleAttribute('data-active', k === i));
        dots.forEach((d, k) => d.toggleAttribute('data-active', k === i));
      };
      let timer = setInterval(() => show(i + 1), 30000);
      const reset = () => { clearInterval(timer); timer = setInterval(() => show(i + 1), 30000); };
      dots.forEach((d, k) => d.addEventListener('click', () => { show(k); reset(); }));
      g.querySelectorAll('.cs2-gallery-arrow').forEach(btn =>
        btn.addEventListener('click', () => { show(i + Number(btn.dataset.dir)); reset(); }));
      show(i);
    });
  }

  function textBlock(b) {
    // Two-column variant: prose on one side, a square image on the other.
    if (b.mediaSide && (b.slot || b.figureHtml)) {
      const side = b.mediaSide === 'right' ? 'right' : 'left';
      const figure = b.figureHtml
        ? `<div class="cs2-statement-figure">${l(b.figureHtml)}</div>`
        : b.gallery
        ? galleryFigure(b.gallery, b.galleryStyle, false, b.figureStyle)
        : `<div class="cs2-statement-figure"${b.figureStyle ? ` style="${b.figureStyle}"` : ''}><image-slot id="${b.slot}" shape="rounded" radius="12"
          ${b.slotSrc ? `src="${b.slotSrc}"` : ''}
          placeholder="${t('Redacted — drop image', 'מצונזר — גרור תמונה')}"
          style="${b.slotStyle || 'display:block;width:100%;aspect-ratio:1/1;'}"></image-slot></div>`;
      const main = `<div class="cs2-statement-main">
          ${eyebrow(b.label)}
          ${b.heading ? `<h2 class="cs2-h2">${l(b.heading)}</h2>` : ''}
          <div class="cs2-prose">${proseParas(b.body, b.leadStyle)}</div>
        </div>`;
      return `
        <section class="cs2-section cs2-statement-media">
          <div class="cs2-wrap cs2-narrow cs2-statement-grid cs2-media-${side}"${b.wrapStyle ? ` style="${b.wrapStyle}"` : ''}>
            ${side === 'right' ? main + figure : figure + main}
          </div>
          ${embedBlock(b.embed)}
          ${screensBlock(b.screens)}
        </section>`;
    }
    const slot = b.gallery
      ? `<div class="cs2-wrap">${galleryFigure(b.gallery, b.galleryStyle, true, b.figureStyle)}</div>`
      : b.slot
      ? `<div class="cs2-wrap"><image-slot id="${b.slot}" shape="rounded" radius="12"${b.slotFit ? ` fit="${b.slotFit}"` : ''}
           ${b.slotSrc ? `src="${b.slotSrc}"` : ''}
           placeholder="${t('Redacted — drop image', 'מצונזר — גרור תמונה')}"
           style="${b.slotStyle || 'display:block;width:100%;aspect-ratio:16/9;margin-top:48px;'}"></image-slot></div>`
      : '';
    // Two-column variant: prose left, phone prototype right.
    if (b.embed && b.embed.variant === 'phone' && b.embed.layout === 'side') {
      const e = b.embed, w = e.width || 452, h = e.height || 923;
      return `
        <section class="cs2-section">
          <div class="cs2-wrap cs2-narrow cs2-ui-split">
            <div class="cs2-ui-split-text">
              ${eyebrow(b.label)}
              ${b.heading ? `<h2 class="cs2-h2">${l(b.heading)}</h2>` : ''}
              <div class="cs2-prose">${proseParas(b.body, b.leadStyle)}</div>
            </div>
            <div class="cs2-ui-split-media">
              <div class="cs2-embed-phone" style="width:${w}px;height:${h}px;max-width:100%;">
                <iframe src="${e.src}" title="${t('Interactive prototype', 'אב-טיפוס אינטראקטיבי')}"
                  width="${w}" height="${h}" allowfullscreen loading="lazy"></iframe>
              </div>
              ${e.caption ? `<p class="cs2-embed-cap">${l(e.caption)}</p>` : ''}
            </div>
          </div>
          ${slot}
          ${screensBlock(b.screens)}
        </section>`;
    }
    return `
      <section class="cs2-section">
        <div class="cs2-wrap cs2-narrow">
          ${eyebrow(b.label)}
          ${b.heading ? `<h2 class="cs2-h2">${l(b.heading)}</h2>` : ''}
          <div class="cs2-prose">${proseParas(b.body, b.leadStyle)}</div>
        </div>
        ${embedBlock(b.embed)}
        ${slot}
        ${screensBlock(b.screens)}
      </section>`;
  }

  function listBlock(b) {
    const items = (b.items || []).map(it => `<li>${l(it)}</li>`).join('');
    return `
      <section class="cs2-section">
        <div class="cs2-wrap">${eyebrow(b.label)}</div>
        <div class="cs2-wrap cs2-overview-grid">
          <div class="cs2-overview-text">
            ${b.heading ? `<h2 class="cs2-h2">${l(b.heading)}</h2>` : ''}
            ${b.intro ? `<p class="cs2-lead">${l(b.intro)}</p>` : ''}
          </div>
          <div class="cs2-groups">
            <ul class="cs2-checklist">${items}</ul>
          </div>
        </div>
      </section>`;
  }

  function comparisonVisual(c) {
    const tiles = (c.leftItems || []).map(it =>
      `<div class="cs2-comp-tile"><span>${l(it)}</span></div>`).join('');
    return `
      <div class="cs2-wrap">
        <div class="cs2-comparison">
          <div class="cs2-comp-left">
            <span class="cs2-comp-label">${l(c.leftLabel)}</span>
            <div class="cs2-comp-tiles">${tiles}</div>
          </div>
          <div class="cs2-comp-center">
            <span class="cs2-comp-arrow">&rarr;</span>
            <span class="cs2-comp-metric">${l(c.metric)}</span>
          </div>
          <div class="cs2-comp-right">
            <span class="cs2-comp-label cs2-comp-label-hl">${l(c.rightLabel)}</span>
            <div class="cs2-comp-dashboard">
              <div class="cs2-comp-dash-sidebar"><i></i><i></i><i></i><i></i><i></i></div>
              <div class="cs2-comp-dash-main">
                <div class="cs2-comp-dash-header"></div>
                <div class="cs2-comp-dash-row"><div class="cs2-comp-dash-card"></div><div class="cs2-comp-dash-card"></div><div class="cs2-comp-dash-card"></div></div>
                <div class="cs2-comp-dash-row"><div class="cs2-comp-dash-wide"></div></div>
              </div>
            </div>
          </div>
        </div>
      </div>`;
  }

  function resultsBlock(r) {
    const metrics = (r.metrics || []).map(m => `
      <div class="cs2-metric">
        <span class="cs2-metric-val">${m.value}</span>
        <span class="cs2-metric-label">${l(m.label)}</span>
      </div>`).join('');
    const items = (r.items || []).map(it => `<li>${l(it)}</li>`).join('');
    const comp = r.comparison ? comparisonVisual(r.comparison) : '';
    const slot = r.slot
      ? `<div class="cs2-wrap"><image-slot id="${r.slot}" shape="rounded" radius="12"${r.slotFit ? ` fit="${r.slotFit}"` : ''}
           ${r.slotSrc ? `src="${r.slotSrc}"` : ''}
           placeholder="${r.slotPlaceholder ? l(r.slotPlaceholder) : t('Redacted \u2014 drop image', '\u05de\u05e6\u05d5\u05e0\u05d6\u05e8 \u2014 \u05d2\u05e8\u05e8 \u05ea\u05de\u05d5\u05e0\u05d4')}"
           style="${r.slotStyle || 'display:block;width:100%;aspect-ratio:16/9;margin-top:60px;'}"></image-slot></div>`
      : '';
    return `
      <section class="cs2-section cs2-results">
        <div class="cs2-wrap cs2-narrow">
          ${eyebrow(r.label)}
          <h2 class="cs2-h2 cs2-results-statement">${l(r.statement)}</h2>
          ${r.body ? `<div class="cs2-prose cs2-results-body">${proseParas(r.body)}</div>` : ''}
        </div>
        ${metrics ? `<div class="cs2-wrap"><div class="cs2-metrics">${metrics}</div></div>` : ''}
        ${comp}
        ${slot}
        ${items ? `<div class="cs2-wrap"><ul class="cs2-checklist cs2-checklist-wide">${items}</ul></div>` : ''}
      </section>`;
  }

  function personasBlock(b) {
    const field = (label, val, isList) => {
      if (!val || (Array.isArray(val) && !val.length)) return '';
      const content = isList
        ? `<ul>${val.map(v => `<li>${l(v)}</li>`).join('')}</ul>`
        : `<p>${l(val)}</p>`;
      return `<div class="cs2-pfield"><h5>${label}</h5>${content}</div>`;
    };
    const cards = b.items.map((p, i) => `
      <div class="cs2-persona ${i % 2 ? 'cs2-persona-rev' : ''}">
        <div class="cs2-persona-media">
          <image-slot id="${p.slot}" shape="rounded" radius="12"
            placeholder="${t('Drop a portrait', 'גרור דיוקן')}"
            style="display:block;width:100%;aspect-ratio:3/4;"></image-slot>
          ${p.role ? `<span class="cs2-persona-role">${l(p.role)}</span>` : ''}
        </div>
        <div class="cs2-persona-body">
          <h3 class="cs2-persona-name">${l(p.name)}</h3>
          <p class="cs2-persona-meta">${l(p.meta)}</p>
          <p class="cs2-persona-summary">${l(p.summary)}</p>
          <div class="cs2-persona-grid">
            ${field(t('Background', 'רקע'), p.background, false)}
            ${field(t('Tech comfort', 'נוחות טכנולוגית'), p.tech, false)}
            ${field(t('Goals', 'מטרות'), p.goals, true)}
            ${field(t('Pain points', 'נקודות כאב'), p.pains, true)}
            ${field(t('Behaviours', 'התנהגויות'), p.behaviours, true)}
          </div>
          ${p.quote ? `<blockquote class="cs2-persona-quote">${l(p.quote)}</blockquote>` : ''}
        </div>
      </div>`).join('');
    return `
      <section class="cs2-section cs2-personas-section">
        <div class="cs2-wrap cs2-narrow">
          ${eyebrow(b.label)}
          ${b.heading ? `<h2 class="cs2-h2">${l(b.heading)}</h2>` : ''}
          ${b.intro ? `<p class="cs2-body">${l(b.intro)}</p>` : ''}
        </div>
        <div class="cs2-wrap cs2-narrow cs2-carousel">
          <button class="cs2-carousel-btn cs2-carousel-arrow" data-carousel-prev aria-label="${t('Previous', 'הקודם')}">←</button>
          <div class="cs2-carousel-viewport">
            <div class="cs2-personas" data-carousel-track>${cards}</div>
          </div>
          <button class="cs2-carousel-btn cs2-carousel-arrow" data-carousel-next aria-label="${t('Next', 'הבא')}">→</button>
        </div>
        <div class="cs2-wrap cs2-carousel-dots" data-carousel-dots></div>
      </section>`;
  }

  function initCarousels() {
    document.querySelectorAll('.cs2-carousel').forEach(carousel => {
      const track = carousel.querySelector('[data-carousel-track]');
      const section = carousel.closest('.cs2-personas-section');
      const prev = section.querySelector('[data-carousel-prev]');
      const next = section.querySelector('[data-carousel-next]');
      if (!track) return;
      const cards = [...track.children];
      const dotsWrap = section.querySelector('[data-carousel-dots]');
      if (dotsWrap) {
        dotsWrap.innerHTML = cards.map((_, i) =>
          `<button class="cs2-dot" data-dot="${i}" aria-label="${i + 1}"></button>`).join('');
      }
      const dots = dotsWrap ? [...dotsWrap.children] : [];
      const step = () => track.clientWidth; // one card per viewport
      const dir = (document.body.classList.contains('he')) ? -1 : 1;
      const activeIndex = () => Math.round(Math.abs(track.scrollLeft) / Math.max(1, step()));
      const update = () => {
        const maxScroll = track.scrollWidth - track.clientWidth - 2;
        const atStart = Math.abs(track.scrollLeft) <= 2;
        const atEnd = Math.abs(track.scrollLeft) >= maxScroll;
        if (prev) prev.disabled = dir > 0 ? atStart : atEnd;
        if (next) next.disabled = dir > 0 ? atEnd : atStart;
        const idx = activeIndex();
        dots.forEach((d, i) => d.classList.toggle('cs2-dot-on', i === idx));
      };
      // Native smooth-scroll is cancelled by scroll-snap:mandatory in some
      // engines, so animate manually with snap temporarily disabled.
      const slideTo = (index) => {
        const max = cards.length - 1;
        const idx = Math.max(0, Math.min(max, index));
        const target = idx * step() * dir;
        const start = track.scrollLeft;
        const dist = target - start;
        if (Math.abs(dist) < 1) return;
        track.style.scrollSnapType = 'none';
        const t0 = performance.now(), ms = 420;
        const ease = (p) => 1 - Math.pow(1 - p, 3);
        const frame = (now) => {
          const p = Math.min(1, (now - t0) / ms);
          track.scrollLeft = start + dist * ease(p);
          if (p < 1) requestAnimationFrame(frame);
          else { track.style.scrollSnapType = ''; update(); }
        };
        requestAnimationFrame(frame);
      };
      prev && prev.addEventListener('click', () => slideTo(activeIndex() - 1));
      next && next.addEventListener('click', () => slideTo(activeIndex() + 1));
      dots.forEach((d, i) => d.addEventListener('click', () => slideTo(i)));
      track.addEventListener('scroll', update, { passive: true });

      // Drag-to-scroll
      let down = false, startX = 0, startScroll = 0, moved = false;
      track.addEventListener('pointerdown', (e) => {
        if (e.target.closest('image-slot')) return;
        down = true; moved = false; startX = e.clientX; startScroll = track.scrollLeft;
        track.classList.add('cs2-dragging');
      });
      window.addEventListener('pointermove', (e) => {
        if (!down) return;
        const dx = e.clientX - startX;
        if (Math.abs(dx) > 4) moved = true;
        track.scrollLeft = startScroll - dx;
      });
      window.addEventListener('pointerup', () => { down = false; track.classList.remove('cs2-dragging'); });
      track.addEventListener('click', (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); } }, true);

      update();
    });
  }

  function reflectionBlock(rf) {
    const blocks = (rf.blocks || []).map(b => {
      const list = b.items
        ? `<ul class="cs2-reflect-list">${b.items.map(it =>
            `<li><strong>${l(it.title)}</strong> ${l(it.body)}</li>`).join('')}</ul>`
        : '';
      return `
      <div class="cs2-reflect">
        <h4>${l(b.title)}</h4>
        ${b.body ? `<p>${l(b.body)}</p>` : ''}
        ${list}
      </div>`;
    }).join('');
    return `
      <section class="cs2-section">
        <div class="cs2-wrap cs2-narrow">
          ${eyebrow(rf.label)}
          ${rf.heading ? `<h2 class="cs2-h2">${l(rf.heading)}</h2>` : ''}
        </div>
        <div class="cs2-wrap"><div class="cs2-reflects">${blocks}</div></div>
      </section>`;
  }

  function flowBlock(b) {
    const items = (b.beforeItems || []).map(it =>
      `<li class="cs2-flow-chip">${l(it)}</li>`).join('');
    return `
      <section class="cs2-section">
        <div class="cs2-wrap cs2-narrow">
          <div class="cs2-flow">
            <div class="cs2-flow-side cs2-flow-before">
              <span class="cs2-flow-tag">${l(b.beforeLabel)}</span>
              <ul class="cs2-flow-chips">${items}</ul>
            </div>
            <div class="cs2-flow-conv" aria-hidden="true"><span class="cs2-flow-arrow">→</span></div>
            <div class="cs2-flow-after">
              <span class="cs2-flow-tag cs2-flow-tag-hl">${l(b.afterTag)}</span>
              <div class="cs2-flow-unified">${l(b.afterLabel)}</div>
            </div>
          </div>
          ${b.caption ? `<p class="cs2-embed-cap cs2-flow-cap">${l(b.caption)}</p>` : ''}
        </div>
      </section>`;
  }

  function renderBlock(b) {
    switch (b.type) {
      case 'statement': return statementBlock(b);
      case 'quote': return quoteSection(b);
      case 'text': return textBlock(b);
      case 'list': return listBlock(b);
      case 'personas': return personasBlock(b);
      case 'results': return resultsBlock(b);
      case 'reflection': return reflectionBlock(b);
      case 'flow': return flowBlock(b);
      default: return '';
    }
  }

  function statementBlock(b) {
    const kind = b.variant === 'problem' ? 'cs2-problem' : '';
    if (b.slot || b.image || b.heading) {
      const side = b.mediaSide === 'right' ? 'right' : 'left';
      const media = b.image
        ? `<img src="${b.image}" alt="${l(b.heading) || ''}" class="cs2-statement-img" />`
        : (b.slot ? `<image-slot id="${b.slot}" shape="rounded" radius="12"
             ${b.slotSrc ? `src="${b.slotSrc}"` : ''}
             placeholder="${t('Redacted — drop image', 'מצונזר — גרור תמונה')}"
             style="${b.slotStyle || 'display:block;width:100%;aspect-ratio:1/1;'}"></image-slot>` : '');
      const figure = b.gallery
        ? galleryFigure(b.gallery)
        : (media ? `<div class="cs2-statement-figure"${b.figureStyle ? ` style="${b.figureStyle}"` : ''}>${media}${b.caption ? `<p class="cs2-figure-caption">${l(b.caption)}</p>` : ''}</div>` : '');
      const main = `<div class="cs2-statement-main">
              ${eyebrow(b.label)}
              ${b.titleStatement ? `<p class="cs2-statement-text cs2-statement-title">${l(b.titleStatement)}</p>`
                : b.heading ? `<h2 class="cs2-h2">${l(b.heading)}</h2>` : ''}
              <div class="cs2-prose">${proseParas(b.text, b.leadStyle)}</div>
            </div>`;
      return `
        <section class="cs2-section cs2-statement cs2-statement-media ${kind}">
          <div class="cs2-wrap cs2-narrow cs2-statement-grid cs2-media-${side}">
            ${side === 'right' ? main + figure : figure + main}
          </div>
        </section>`;
    }
    return statementSection(b.label, b.text, kind);
  }

  function statementSection(label, statement, kind) {
    return `
      <section class="cs2-section cs2-statement ${kind || ''}">
        <div class="cs2-wrap cs2-narrow">
          ${eyebrow(label)}
          <p class="cs2-statement-text">${l(statement)}</p>
        </div>
      </section>`;
  }

  function approachSection(a) {
    const findings = (a.findings || []).map(f => `
      <div class="cs2-finding">
        <h4>${l(f.title)}</h4>
        <p>${l(f.body)}</p>
      </div>`).join('');
    return `
      <section class="cs2-section">
        <div class="cs2-wrap">
          ${eyebrow(a.label)}
          <h2 class="cs2-h2">${l(a.heading)}</h2>
        </div>
        <div class="cs2-wrap cs2-overview-grid">
          <div class="cs2-overview-text">
            <p class="cs2-lead">${l(a.body)}</p>
          </div>
          ${findings ? `
          <div class="cs2-groups">
            <div class="cs2-group">
              <p class="cs2-group-label">${t('In The Field', 'בשטח')}</p>
              <div class="cs2-finding-list">${findings}</div>
            </div>
          </div>` : ''}
        </div>
      </section>`;
  }

  function quoteSection(q) {
    return `
      <section class="cs2-section cs2-quote-section">
        <div class="cs2-wrap">
          <blockquote class="cs2-quote">
            <p>${l(q.text)}</p>
            <cite>${l(q.cite)}</cite>
          </blockquote>
        </div>
      </section>`;
  }

  function solutionSection(s) {
    const screens = (s.screens || []).map((sc, i) => `
      <div class="cs2-screen ${i % 2 ? 'cs2-screen-rev' : ''}">
        <div class="cs2-screen-text">
          <span class="cs2-screen-num">${String(i + 1).padStart(2, '0')}</span>
          <h3>${l(sc.title)}</h3>
          <p>${l(sc.desc)}</p>
        </div>
        <div class="cs2-screen-media">
          <image-slot id="${sc.slot}" shape="rounded" radius="10"
            placeholder="${t('Redacted — drop screen', 'מצונזר — גרור מסך')}"
            style="display:block;width:100%;aspect-ratio:16/10;"></image-slot>
        </div>
      </div>`).join('');
    return `
      <section class="cs2-section">
        <div class="cs2-wrap cs2-narrow">
          ${eyebrow(s.label)}
          <h2 class="cs2-h2">${l(s.heading)}</h2>
          ${s.intro ? `<p class="cs2-body">${l(s.intro)}</p>` : ''}
        </div>
        ${s.embed ? `
        <div class="cs2-embed-bleed">
          <div class="cs2-embed">
            <iframe src="${s.embed.src}" title="${t('Interactive prototype', 'אב-טיפוס אינטראקטיבי')}"
              width="1920" height="1000" allowfullscreen loading="lazy"></iframe>
          </div>
          ${s.embed.caption ? `<p class="cs2-embed-cap">${l(s.embed.caption)}</p>` : ''}
        </div>` : ''}
        <div class="cs2-wrap"><div class="cs2-screens">${screens}</div></div>
      </section>`;
  }

  function resultsSection(r) {
    const metrics = (r.metrics || []).map(m => `
      <div class="cs2-metric">
        <span class="cs2-metric-val">${m.value}</span>
        <span class="cs2-metric-label">${l(m.label)}</span>
      </div>`).join('');
    return `
      <section class="cs2-section cs2-results">
        <div class="cs2-wrap cs2-narrow">
          ${eyebrow(r.label)}
          <h2 class="cs2-h2 cs2-results-statement">${l(r.statement)}</h2>
        </div>
        <div class="cs2-wrap"><div class="cs2-metrics">${metrics}</div></div>
      </section>`;
  }

  function reflectionSection(rf) {
    const blocks = (rf.blocks || []).map(b => `
      <div class="cs2-reflect">
        <h4>${l(b.title)}</h4>
        <p>${l(b.body)}</p>
      </div>`).join('');
    return `
      <section class="cs2-section">
        <div class="cs2-wrap cs2-narrow">
          ${eyebrow(rf.label)}
          <h2 class="cs2-h2">${l(rf.heading)}</h2>
        </div>
        <div class="cs2-wrap"><div class="cs2-reflects">${blocks}</div></div>
      </section>`;
  }

  // Fallback for projects without a rich caseStudy: render their sections.
  function fallbackSections(p) {
    return p.sections.map((s, i) => {
      const block = statementSection(s.heading, s.body);
      // Insert an image slot after the first section for visual rhythm.
      if (i === 0) {
        return block + `
          <section class="cs2-section">
            <div class="cs2-wrap">
              <image-slot id="cs-${p.id}-fb-1" shape="rounded" radius="10"
                placeholder="${t('Drop a project image', 'גרור תמונת פרויקט')}"
                style="display:block;width:100%;aspect-ratio:16/9;"></image-slot>
            </div>
          </section>`;
      }
      return block;
    }).join('');
  }

  function prevNextNav(p) {
    const idx = PROJECTS.findIndex(x => x.id === p.id);
    const prev = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
    const next = PROJECTS[(idx + 1) % PROJECTS.length];
    const href = (x) => `case-study.html?id=${x.id}` + (lang === 'he' ? '&lang=he' : '');
    return `
      <nav class="cs2-pn">
        <a class="cs2-pn-btn" href="${href(prev)}">
          <span class="cs2-pn-dir">${t('← Previous', 'הקודם →')}</span>
          <span class="cs2-pn-title">${l(prev.title)}</span>
        </a>
        <a class="cs2-pn-btn cs2-pn-end" href="${href(next)}">
          <span class="cs2-pn-dir">${t('Next →', '← הבא')}</span>
          <span class="cs2-pn-title">${l(next.title)}</span>
        </a>
      </nav>`;
  }

  function footerBlock() {
    return `
      <footer class="cs2-footer">
        <div class="cs2-wrap cs2-narrow">
          <span class="cs2-eyebrow">${t('Like what you see?', 'אהבת את מה שראית?')}</span>
          <h2 class="cs2-footer-h">${t("Let's work together.", 'בואו נעבוד יחד.')}</h2>
          <a class="cs2-footer-link" href="Amit Naim Portfolio.html#work">${t('← Back to all work', '→ חזרה לכל העבודות')}</a>
        </div>
      </footer>`;
  }

  function render() {
    document.documentElement.setAttribute('lang', lang);
    root.setAttribute('data-project', project.id);
    document.body.classList.toggle('he', lang === 'he');
    document.title = `${l(project.title)} — Amit Naim`;

    const cs = project.caseStudy;
    let body = '';
    body += heroBlock(project);
    if (cs && cs.blocks) {
      body += cs.blocks.map(renderBlock).join('');
    } else if (cs) {
      if (cs.problem) body += statementSection(cs.problem.label, cs.problem.statement, 'cs2-problem');
      if (cs.approach) body += approachSection(cs.approach);
      if (cs.quote) body += quoteSection(cs.quote);
      if (cs.solution) body += solutionSection(cs.solution);
      if (cs.results) body += resultsSection(cs.results);
      if (cs.reflection) body += reflectionSection(cs.reflection);
    } else {
      body += fallbackSections(project);
    }
    body += `<div class="cs2-wrap">${prevNextNav(project)}</div>`;
    body += footerBlock();

    root.innerHTML = body;

    // Topbar bits
    const tb = document.querySelector('.cs2-topbar-title');
    if (tb) tb.textContent = l(project.title);
    document.querySelectorAll('.cs2-lang-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });

    // Reveal on scroll
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('cs2-in'); });
    }, { threshold: 0.12 });
    root.querySelectorAll('.cs2-section, .cs2-hero-media').forEach(el => {
      el.classList.add('cs2-reveal');
      io.observe(el);
    });

    initCarousels();
    initGalleries();
    if (window.initHeroWaves) window.initHeroWaves();
  }

  // Language toggle
  document.querySelectorAll('.cs2-lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      lang = btn.dataset.lang;
      const u = new URL(location.href);
      u.searchParams.set('lang', lang);
      history.replaceState(null, '', u);
      render();
      window.scrollTo({ top: 0 });
    });
  });

  render();
})();
