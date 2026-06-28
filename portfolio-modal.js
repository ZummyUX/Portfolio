// portfolio-modal.js — case study modal
// Reads window.PORTFOLIO and wires up modal open/close.

(function() {
  const { ART, PROJECTS } = window.PORTFOLIO;
  const byId = Object.fromEntries(PROJECTS.map(p => [p.id, p]));

  // ─── Modal shell ───
  const modal = document.createElement('div');
  modal.className = 'cs-modal';
  modal.innerHTML = `
    <div class="cs-backdrop"></div>
    <article class="cs-sheet" role="dialog" aria-modal="true">
      <button class="cs-close" aria-label="Close">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <path d="M6 6 L18 18 M18 6 L6 18"/>
        </svg>
      </button>
      <div class="cs-content"></div>
    </article>
  `;
  document.body.appendChild(modal);

  const content = modal.querySelector('.cs-content');
  const sheet = modal.querySelector('.cs-sheet');

  function getLang() {
    return document.body.classList.contains('he') ? 'he' : 'en';
  }

  function l(obj) {
    if (!obj) return '';
    return obj[getLang()] || obj.en || '';
  }

  function render(id) {
    const p = byId[id];
    if (!p) return;
    const idx = PROJECTS.findIndex(x => x.id === id);
    const prev = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
    const next = PROJECTS[(idx + 1) % PROJECTS.length];

    content.innerHTML = `
      <header class="cs-hero">
        <div class="cs-art">${ART[p.id] || ''}</div>
        <div class="cs-hero-inner">
          <span class="cs-tag">${l(p.tag)}</span>
          <h2 class="cs-title">${l(p.title)}</h2>
          <p class="cs-meta">${p.meta}</p>
        </div>
      </header>
      <div class="cs-body">
        <p class="cs-summary">${l(p.summary)}</p>
        <dl class="cs-stats">
          <div><dt>${getLang() === 'he' ? 'תפקיד' : 'Role'}</dt><dd>${l(p.role)}</dd></div>
          <div><dt>${getLang() === 'he' ? 'משך' : 'Duration'}</dt><dd>${l(p.duration)}</dd></div>
          <div><dt>${getLang() === 'he' ? 'פלטפורמה' : 'Platform'}</dt><dd>${l(p.platform)}</dd></div>
        </dl>
        ${p.sections.map(s => `
          <section class="cs-section">
            <h3>${l(s.heading)}</h3>
            <p>${l(s.body)}</p>
          </section>
        `).join('')}
        <footer class="cs-nav">
          <button class="cs-nav-btn" data-go="${prev.id}">
            <span class="cs-nav-dir">${getLang() === 'he' ? 'הבא →' : '← Previous'}</span>
            <span class="cs-nav-title">${l(prev.title)}</span>
          </button>
          <button class="cs-nav-btn cs-nav-end" data-go="${next.id}">
            <span class="cs-nav-dir">${getLang() === 'he' ? '← הקודם' : 'Next →'}</span>
            <span class="cs-nav-title">${l(next.title)}</span>
          </button>
        </footer>
      </div>
    `;
    content.scrollTop = 0;
  }

  function open(id) {
    render(id);
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function close() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  modal.querySelector('.cs-close').addEventListener('click', close);
  modal.querySelector('.cs-backdrop').addEventListener('click', close);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) close();
  });
  content.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-go]');
    if (btn) render(btn.dataset.go);
  });

  // Expose
  window.openCaseStudy = open;

  // ─── Render project cards into existing .projects-grid placeholder ───
  function renderCards() {
    const grid = document.querySelector('.projects-grid');
    if (!grid) return;
    const ORDER = ['elbit', 'stor1', 'stor2', 'dragon', 'pacs', 'carestream', 'ezer', 'clalit'];
    const ordered = ORDER.map(id => byId[id]).filter(Boolean);
    grid.innerHTML = ordered.map((p, i) => `
      <div class="project-card card-${p.id}" data-cs="${p.id}">
        <div class="project-art">${ART[p.id] || ''}</div>
        <div class="project-overlay"></div>
        <div class="project-info">
          <span class="project-tag" data-i18n="tag" data-en="${p.tag.en}" data-he="${p.tag.he}">${l(p.tag)}</span>
          <h3 class="project-name" data-i18n="title" data-en="${p.title.en}" data-he="${p.title.he}">${l(p.title)}</h3>
          <p class="project-meta">${p.meta}</p>
        </div>
        <div class="project-arrow">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M7 17 L17 7 M9 7 L17 7 L17 15"/>
          </svg>
        </div>
      </div>
    `).join('');
    grid.querySelectorAll('.project-card').forEach(card => {
      card.style.cursor = 'pointer';
      const go = () => {
        const lang = getLang();
        window.location.href = `case-study.html?id=${card.dataset.cs}` + (lang === 'he' ? '&lang=he' : '');
      };
      card.addEventListener('click', go);
      card.setAttribute('role', 'link');
      card.setAttribute('tabindex', '0');
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); }
      });
    });
  }

  // Re-translate on lang change
  function retranslate() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const lang = getLang();
      el.textContent = el.dataset[lang] || el.dataset.en;
    });
    // Re-render modal if open
    if (modal.classList.contains('open')) {
      const currentId = content.querySelector('[data-go]')?.dataset.go;
      // crude: rebuild from first match
      const visibleTitle = content.querySelector('.cs-title')?.textContent;
      const match = PROJECTS.find(p => p.title.en === visibleTitle || p.title.he === visibleTitle);
      if (match) render(match.id);
    }
  }
  window.__retranslatePortfolio = retranslate;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderCards);
  } else {
    renderCards();
  }
})();
