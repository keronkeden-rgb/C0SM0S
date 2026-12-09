/* =========================================================
   C0SM0S — 공통 스크립트
   헤더/푸터 주입, 별 배경, 이미지 플레이스홀더, 라이트박스, 공통 카드
   ========================================================= */
(function () {
  const SV = window.SV;

  /* ---------- 유틸 ---------- */
  SV.esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  SV.pad = n => String(n).padStart(2, '0');
  SV.guild = id => SV.guilds.find(g => g.id === id);
  SV.char = id => SV.characters.find(c => c.id === id);
  SV.qs = (s, r) => (r || document).querySelector(s);
  SV.qsa = (s, r) => Array.from((r || document).querySelectorAll(s));
  SV.param = k => new URLSearchParams(location.search).get(k);

  /* ---------- 이미지 경로 (이미지는 있다고 가정) ---------- */
  // ★ 임시 테스트 이미지. 실제 전신 일러스트를 넣을 때는 이 줄을 지우거나 ''(빈 문자열)로 바꾸세요.
  SV.testFull = 'https://throneofthegods.neocities.org/splash/backNo/Riyo.png';

  SV.p = {
    kv: 'assets/img/main/kv.webp',
    guildCover: id => `assets/img/guilds/${id}/cover.webp`,
    guildEmblem: id => `assets/img/guilds/${id}/emblem.webp`,
    portrait: id => `assets/img/characters/${id}/portrait.webp`, // 3:4 썸네일
    // 전신 일러스트 = 배경 투명 PNG/WEBP 전제. 임시 테스트 이미지가 켜져 있으면 모든 캐릭터에 그 이미지를 씁니다.
    full: id => SV.testFull || `assets/img/characters/${id}/full.webp`,
    banner: id => `assets/img/characters/${id}/banner.webp`,     // 16:9 배너
    expr: (id, k) => `assets/img/characters/${id}/expr_${k}.webp`
  };

  /* ---------- 이미지 + 플레이스홀더 ----------
     이미지가 없으면 그라데이션 + 라벨이 보이고, 있으면 이미지가 덮습니다. */
  SV.ph = function (src, label, o) {
    o = o || {};
    const style = o.ar ? ` style="aspect-ratio:${o.ar}"` : '';
    const c = o.guild ? ` data-guild="${o.guild}"` : '';
    return `<span class="ph ${o.cls || ''}"${c}${style} data-label="${SV.esc(label)}">` +
      `<img src="${SV.esc(src)}" alt="${SV.esc(o.alt || label)}" loading="${o.eager ? 'eager' : 'lazy'}" ` +
      `onload="this.parentNode.classList.add('is-loaded')" onerror="this.classList.add('is-missing')"></span>`;
  };

  /* ---------- 공통 카드 ---------- */
  SV.rankBadge = r => `<span class="rank" data-rank="${SV.esc(r)}">${SV.esc(r)}</span>`;
  SV.guildTag = id => {
    const g = SV.guild(id);
    return `<span class="gtag" data-guild="${id}"><i></i>${g.en}</span>`;
  };
  SV.charCard = function (c, href) {
    return `<a class="char-card" data-guild="${c.guild}" href="${href || 'character.html?id=' + c.id}">
      <div class="cc-img">${SV.ph(SV.p.portrait(c.id), c.en, { ar: '3/4', guild: c.guild })}
        <span class="cc-no">No.${SV.pad(c.no)}</span>${SV.rankBadge(c.rank)}</div>
      <div class="cc-body"><div class="cc-en">${c.en}</div><div class="cc-name">${c.name}</div>
        <div class="cc-meta">${SV.guildTag(c.guild)}</div></div></a>`;
  };
  SV.slotCard = (label) => `<div class="char-card slot"><div class="cc-img"><div class="slot-in"><span class="slot-plus">+</span><span>${label || 'SIGNAL WAITING'}</span></div></div>
      <div class="cc-body"><div class="cc-en">NEXT</div><div class="cc-name">???</div><div class="cc-meta"><span class="gtag"><i></i>COMING</span></div></div></div>`;

  SV.sectionHead = (no, en, ko) =>
    `<div class="sec-head reveal"><span class="sec-no">${no}</span><div><h2 class="sec-en">${en}</h2><p class="sec-ko">${ko}</p></div><span class="sec-line"></span></div>`;

  /* ---------- 헤더 / 푸터 ---------- */
  const NAV = [
    ['index.html', 'home', 'HOME', '홈'],
    ['world.html', 'world', 'WORLD', '세계관'],
    ['guilds.html', 'guilds', 'GUILD', '길드'],
    ['viewer.html', 'characters', 'CHARACTER', '캐릭터'],
    ['gallery.html', 'gallery', 'GALLERY', '갤러리']
  ];
  function buildChrome() {
    const page = document.body.dataset.page;
    const h = document.getElementById('site-header');
    if (h) {
      h.className = 'site-header';
      h.innerHTML = `<div class="hd-inner">
        <a class="logo" href="index.html"><span class="logo-mark" aria-hidden="true"></span><span class="logo-text">C<b>0</b>SM<b>0</b>S</span></a>
        <nav class="gnav" id="gnav">${NAV.map(n => `<a href="${n[0]}" class="${n[1] === page || (n[1] === 'characters' && (page === 'viewer' || page === 'character')) ? 'on' : ''}"><span class="n-en">${n[2]}</span><span class="n-ko">${n[3]}</span></a>`).join('')}</nav>
        <button class="burger" id="burger" aria-label="메뉴" aria-expanded="false"><span></span><span></span><span></span></button></div>`;
      const b = document.getElementById('burger');
      b.addEventListener('click', () => {
        const o = document.body.classList.toggle('nav-open');
        b.setAttribute('aria-expanded', o);
      });
      window.addEventListener('scroll', () => h.classList.toggle('scrolled', scrollY > 24), { passive: true });
    }
    const f = document.getElementById('site-footer');
    if (f) {
      f.className = 'site-footer';
      f.innerHTML = `<div class="container ft-inner">
        <div><div class="logo-text">C<b>0</b>SM<b>0</b>S</div><p class="ft-note">AI 채팅 세계관 소개 사이트 · 제작 중 (가제)</p></div>
        <div class="ft-links">${NAV.map(n => `<a href="${n[0]}">${n[2]}</a>`).join('')}</div>
        <p class="ft-copy">이 사이트의 모든 캐릭터와 설정은 창작물입니다.</p></div>`;
    }
  }

  /* ---------- 별 배경 ---------- */
  function starfield() {
    let c = document.getElementById('starfield');
    if (!c) { c = document.createElement('canvas'); c.id = 'starfield'; c.setAttribute('aria-hidden', 'true'); document.body.prepend(c); }
    const ctx = c.getContext('2d');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w, h, S = [], meteor = null, t0 = 0;
    function init() {
      w = c.width = innerWidth; h = c.height = innerHeight;
      const n = Math.min(240, Math.floor(w * h / 8500));
      S = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.2 + .25, a: Math.random() * 6.28, s: Math.random() * .02 + .004, v: Math.random() * .06 + .008, hue: Math.random() < .12 ? 'gold' : 'w' }));
    }
    function draw(t) {
      ctx.clearRect(0, 0, w, h);
      for (const s of S) {
        if (!reduce) { s.a += s.s; s.y += s.v; if (s.y > h) { s.y = 0; s.x = Math.random() * w; } }
        const o = Math.max(.12, .4 + .5 * Math.sin(s.a));
        ctx.fillStyle = s.hue === 'gold' ? `rgba(242,196,109,${o})` : `rgba(208,220,255,${o})`;
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.283); ctx.fill();
      }
      if (!reduce) {
        if (!meteor && t - t0 > 7000 + Math.random() * 5000) { meteor = { x: Math.random() * w * .8 + w * .2, y: Math.random() * h * .4, l: 0 }; t0 = t; }
        if (meteor) {
          meteor.x -= 11; meteor.y += 5; meteor.l += 1;
          const g = ctx.createLinearGradient(meteor.x, meteor.y, meteor.x + 110, meteor.y - 50);
          g.addColorStop(0, 'rgba(255,255,255,.9)'); g.addColorStop(1, 'rgba(255,255,255,0)');
          ctx.strokeStyle = g; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(meteor.x, meteor.y); ctx.lineTo(meteor.x + 110, meteor.y - 50); ctx.stroke();
          if (meteor.l > 70) meteor = null;
        }
        requestAnimationFrame(draw);
      }
    }
    init(); requestAnimationFrame(draw);
    addEventListener('resize', () => { init(); if (reduce) draw(0); });
  }

  /* ---------- 스크롤 리빌 ---------- */
  SV.reveal = function () {
    const els = SV.qsa('.reveal:not(.in)');
    if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); return; }
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
    els.forEach(e => io.observe(e));
  };

  /* ---------- 라이트박스 ---------- */
  let LB = null;
  function lbBuild() {
    const d = document.createElement('div');
    d.className = 'lightbox'; d.innerHTML = `<button class="lb-close" aria-label="닫기">✕</button>
      <button class="lb-nav prev" aria-label="이전">‹</button><button class="lb-nav next" aria-label="다음">›</button>
      <figure class="lb-fig"><div class="lb-stage"></div><figcaption class="lb-cap"></figcaption></figure>`;
    document.body.appendChild(d);
    LB = { el: d, items: [], i: 0 };
    d.addEventListener('click', e => { if (e.target === d || e.target.classList.contains('lb-close')) SV.lightbox.close(); });
    SV.qs('.prev', d).addEventListener('click', () => SV.lightbox.go(-1));
    SV.qs('.next', d).addEventListener('click', () => SV.lightbox.go(1));
    addEventListener('keydown', e => {
      if (!d.classList.contains('open')) return;
      if (e.key === 'Escape') SV.lightbox.close();
      if (e.key === 'ArrowLeft') SV.lightbox.go(-1);
      if (e.key === 'ArrowRight') SV.lightbox.go(1);
    });
  }
  SV.lightbox = {
    open(items, i) {
      if (!LB) lbBuild();
      LB.items = items; LB.i = i || 0; this.show(); LB.el.classList.add('open'); document.body.classList.add('no-scroll');
    },
    show() {
      const it = LB.items[LB.i];
      SV.qs('.lb-stage', LB.el).innerHTML = it.cut
        ? SV.ph(it.src, it.title, { cls: 'cutout lb-cut', eager: true })
        : SV.ph(it.src, it.title, { ar: it.ar || '3/4', cls: 'lb-ph', eager: true });
      SV.qs('.lb-cap', LB.el).textContent = it.title + (LB.items.length > 1 ? `  (${LB.i + 1} / ${LB.items.length})` : '');
      LB.el.classList.toggle('single', LB.items.length < 2);
    },
    go(d) { LB.i = (LB.i + d + LB.items.length) % LB.items.length; this.show(); },
    close() { LB.el.classList.remove('open'); document.body.classList.remove('no-scroll'); }
  };

  document.addEventListener('DOMContentLoaded', () => { buildChrome(); starfield(); SV.reveal(); });
})();
