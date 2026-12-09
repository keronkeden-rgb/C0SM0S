/* ==========================================================================
   C0SM0S — common.js
   모든 페이지에서 쓰는 공통 기능
   - 헤더/푸터 주입, 이미지 자리표시, 카드 템플릿, 스크롤 등장, 헬퍼
   - 전역: window.UI
   ========================================================================== */
(function () {
  'use strict';

  const D = window.C0SM0S;
  const CFG = D.config;

  /* ---------- 작은 헬퍼 ---------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const esc = (s) =>
    String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const param = (name) => new URLSearchParams(location.search).get(name);

  const guildOf = (id) => D.guilds.find((g) => g.id === id);
  const charOf = (id) => D.characters.find((c) => c.id === id);
  const accentOf = (c) => (guildOf(c.guild) || {}).accent || 'magenta';

  /* ---------- 아이콘 ---------- */
  const ICON = {
    left: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M10 2 4 8l6 6"/></svg>',
    right: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="m6 2 6 6-6 6"/></svg>',
    up: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="m2 10 6-6 6 6"/></svg>',
    down: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="m2 6 6 6 6-6"/></svg>',
    close: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 3l10 10M13 3 3 13"/></svg>',
    star: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M16 3l2.6 10.4L29 16l-10.4 2.6L16 29l-2.6-10.4L3 16l10.4-2.6z"/></svg>',
  };

  /* 길드 글리프: 이미지 파일 없이도 쓸 수 있는 SVG 심볼 */
  function glyph(guildId, cls = '') {
    const body = {
      eclipse:
        '<circle cx="16" cy="16" r="6" fill="currentColor" stroke="none"/><circle cx="16" cy="16" r="11"/><path d="M16 1.5v4M16 26.5v4M1.5 16h4M26.5 16h4"/>',
      spica:
        '<path d="M16 2l3 11 11 3-11 3-3 11-3-11L2 16l11-3z"/><circle cx="16" cy="16" r="1.6" fill="currentColor" stroke="none"/>',
      mabon:
        '<circle cx="16" cy="16" r="11"/><path d="M16 5v22M5 16h22"/><circle cx="16" cy="16" r="3" fill="currentColor" stroke="none"/>',
    }[guildId] || '<circle cx="16" cy="16" r="10"/>';
    return `<svg class="glyph ${cls}" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  }

  /* ---------- 이미지 자리표시 ----------
     imgBox(src, { ratio, contain, cls, alt })
     → <span class="img"> 안에 <img> 와 자리표시가 같이 들어 있어요.
     이미지가 없거나 깨지면 자동으로 .is-missing 이 붙어요. */
  function imgInner(src, alt) {
    const path = CFG.showMissingPath ? `<small>${esc(src)}</small>` : '';
    return `<img src="${esc(src)}" alt="${esc(alt || '')}" loading="lazy" decoding="async"><span class="img__ph" aria-hidden="true">${ICON.star}${path}</span>`;
  }
  function imgBox(src, opts = {}) {
    const style = opts.ratio ? ` style="--ratio:${esc(opts.ratio)}"` : '';
    const cls = ['img', opts.contain ? 'img--contain' : '', opts.cls || ''].filter(Boolean).join(' ');
    return `<span class="${cls}"${style}>${imgInner(src, opts.alt)}</span>`;
  }
  function watchImages(root = document) {
    $$('.img > img', root).forEach((img) => {
      if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) img.parentNode.classList.add('is-missing');
    });
  }
  /* 파일이 없어서 error 가 나면 자리표시 표시 (캡처링으로 한 번에 처리) */
  document.addEventListener(
    'error',
    (e) => {
      const t = e.target;
      if (t && t.tagName === 'IMG' && t.parentNode && t.parentNode.classList.contains('img')) t.parentNode.classList.add('is-missing');
    },
    true
  );
  /* HTML에 [data-img] 로 적어 둔 자리를 이미지 박스로 바꿈 */
  function hydrateImages(root = document) {
    $$('[data-img]', root).forEach((el) => {
      if (el.dataset.ready) return;
      el.dataset.ready = '1';
      el.classList.add('img');
      if (el.dataset.contain != null) el.classList.add('img--contain');
      if (el.dataset.ratio) el.style.setProperty('--ratio', el.dataset.ratio);
      el.insertAdjacentHTML('afterbegin', imgInner(el.dataset.img, el.dataset.alt));
    });
    watchImages(root);
  }

  /* ---------- 카드 템플릿 ---------- */
  function charCard(c) {
    const g = guildOf(c.guild);
    return `
      <a class="char-card ${c.status === 'draft' ? 'is-draft' : ''}" href="character.html?id=${esc(c.id)}" data-accent="${esc(g.accent)}" data-id="${esc(c.id)}">
        <div class="char-card__top">
          <span class="rank" data-rank="${esc(c.rank)}">${esc(c.rank)}</span>
          ${glyph(g.id)}
        </div>
        ${imgBox(c.images.thumb, { alt: c.name })}
        <div class="char-card__body">
          <div class="char-card__en">${esc(c.en)}</div>
          <div class="char-card__name">${esc(c.name)}</div>
          <div class="char-card__line">${esc(c.tagline)}</div>
        </div>
      </a>`;
  }
  function signalCard(label = 'NEW SIGNAL', sub = '아직 도착하지 않은 신호') {
    return `
      <div class="signal-card" aria-label="${esc(label)}">
        <div class="q">?</div>
        <div class="t">${esc(label)}</div>
        <div class="s">${esc(sub)}</div>
      </div>`;
  }

  /* ---------- 헤더 / 푸터 ---------- */
  const NAV = [
    { id: 'world', href: 'world.html', en: 'WORLD', ko: '세계관' },
    { id: 'guilds', href: 'guilds.html', en: 'GUILDS', ko: '길드' },
    { id: 'characters', href: 'characters.html', en: 'CHARACTERS', ko: '캐릭터' },
    { id: 'viewer', href: 'viewer.html', en: 'VIEWER', ko: '모아보기' },
    { id: 'gallery', href: 'gallery.html', en: 'GALLERY', ko: '갤러리' },
  ];
  const logoHTML = (extra = '') =>
    `<a class="logo ${extra}" href="index.html" aria-label="C0SM0S"><span>C</span><span class="zero">0</span><span>S</span><span>M</span><span class="zero">0</span><span>S</span></a>`;

  function mountChrome() {
    const page = document.body.dataset.page || '';
    const head = $('#site-header');
    if (head) {
      head.className = 'site-header';
      head.innerHTML = `
        <div class="wrap site-header__in">
          ${logoHTML()}
          <nav class="site-nav" id="site-nav" aria-label="메인 메뉴">
            ${NAV.map((n) => `<a href="${n.href}" ${n.id === page ? 'aria-current="page"' : ''}><span class="en">${n.en}</span><span class="ko">${n.ko}</span></a>`).join('')}
          </nav>
          <a class="btn btn--sm btn--play" href="${esc(CFG.playUrl)}" ${CFG.playUrl !== '#' ? 'target="_blank" rel="noopener"' : ''}>${esc(CFG.playLabel)}<span class="arr"></span></a>
          <button class="nav-toggle" aria-label="메뉴 열기" aria-expanded="false" aria-controls="site-nav"><span></span></button>
        </div>`;
      const toggle = $('.nav-toggle', head);
      toggle.addEventListener('click', () => {
        const open = document.body.classList.toggle('nav-open');
        toggle.setAttribute('aria-expanded', open);
      });
      $$('.site-nav a', head).forEach((a) => a.addEventListener('click', () => document.body.classList.remove('nav-open')));

      const solid = () => head.classList.toggle('is-solid', window.scrollY > 24 || document.body.dataset.solid === 'true');
      solid();
      window.addEventListener('scroll', solid, { passive: true });
    }

    const foot = $('#site-footer');
    if (foot) {
      foot.className = 'site-footer';
      foot.innerHTML = `
        <div class="wrap">
          <div class="site-footer__in">
            <div>
              ${logoHTML()}
              <p>${esc(CFG.genre)} — 별빛 아래 길드와 랭킹, 그리고 서로의 비밀로 이어진 세계.</p>
            </div>
            <div>
              <h4>MENU</h4>
              <ul>${NAV.map((n) => `<li><a href="${n.href}">${n.en} <span style="color:var(--ice-3);font-size:12px">${n.ko}</span></a></li>`).join('')}</ul>
            </div>
            <div>
              <h4>GUILDS</h4>
              <ul>${D.guilds.map((g) => `<li><a href="guilds.html#${g.id}">${g.en}</a></li>`).join('')}</ul>
            </div>
          </div>
          <div class="site-footer__copy">
            <span>© C0SM0S. All characters and settings are original.</span>
            <span>${esc(CFG.totalNote)}</span>
          </div>
        </div>`;
    }
  }

  /* ---------- 스크롤 등장 ---------- */
  let io;
  function reveal(root = document) {
    const els = $$('[data-reveal]:not(.is-in)', root);
    if (!('IntersectionObserver' in window)) return els.forEach((e) => e.classList.add('is-in'));
    io =
      io ||
      new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              en.target.classList.add('is-in');
              io.unobserve(en.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
      );
    els.forEach((el) => io.observe(el));
  }

  /* ---------- 초기화 ---------- */
  function init() {
    document.documentElement.classList.remove('no-js');
    mountChrome();
    hydrateImages();
    reveal();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  window.UI = { $, $$, esc, param, guildOf, charOf, accentOf, ICON, glyph, imgBox, hydrateImages, watchImages, charCard, signalCard, reveal, logoHTML, data: D };
})();
