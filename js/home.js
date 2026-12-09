/* ==========================================================================
   C0SM0S — home.js  (index.html)
   ========================================================================== */
(function () {
  'use strict';
  const { $, $$, esc, data: D, imgBox, glyph, charCard, signalCard, guildOf, charOf } = window.UI;

  /* ---------- 뉴스 티커 ---------- */
  const view = $('#ticker-view');
  if (view && D.news.length) {
    view.innerHTML = D.news
      .map((n) => `<a class="ticker__item" href="${esc(n.href)}"><time>${esc(n.date)}</time><span class="tg">${esc(n.tag)}</span><span class="tt">${esc(n.title)}</span></a>`)
      .join('');
    const items = $$('.ticker__item', view);
    let i = 0, timer;
    items[0].classList.add('is-on');
    const next = () => {
      if (items.length < 2) return;
      const cur = items[i];
      cur.classList.remove('is-on');
      cur.classList.add('is-out');
      i = (i + 1) % items.length;
      items[i].classList.remove('is-out');
      items[i].classList.add('is-on');
      setTimeout(() => cur.classList.remove('is-out'), 600);
    };
    const start = () => { clearInterval(timer); timer = setInterval(next, 4200); };
    view.addEventListener('mouseenter', () => clearInterval(timer));
    view.addEventListener('mouseleave', start);
    start();
  }

  /* ---------- 숫자 ---------- */
  const n = $('#statChars');
  if (n && n.firstChild) n.firstChild.nodeValue = D.characters.length;
  const ng = $('#statGuilds');
  if (ng) ng.textContent = D.guilds.length;

  /* ---------- 세계관 카드 ---------- */
  const wg = $('#wgrid');
  if (wg) {
    wg.innerHTML = D.worldCards
      .map(
        (w) => `
      <a class="wcard" href="world.html#${esc(w.id)}" data-reveal>
        ${imgBox(w.img, { alt: w.ko })}
        <div class="wcard__body">
          <div class="wcard__en">${esc(w.en)}</div>
          <div class="wcard__ko">${esc(w.ko)}</div>
          <p class="wcard__tx">${esc(w.text)}</p>
        </div>
      </a>`
      )
      .join('');
  }

  /* ---------- 길드 패널 (아코디언) ---------- */
  const gp = $('#gpanels');
  if (gp) {
    gp.innerHTML = D.guilds
      .map((g, i) => {
        const mem = g.members
          .map((id) => charOf(id))
          .map((c) => `<a class="m" href="character.html?id=${esc(c.id)}" title="${esc(c.name)}">${imgBox(c.images.thumb, { alt: c.name })}</a>`)
          .join('');
        return `
      <article class="gpanel ${i === 0 ? 'is-active' : ''}" data-accent="${esc(g.accent)}" data-id="${esc(g.id)}" tabindex="0" aria-label="${esc(g.en)}">
        ${imgBox(g.cover, { alt: g.name })}
        <div class="gpanel__vert">${glyph(g.id)}<span>${esc(g.en)}</span></div>
        <div class="gpanel__body">
          ${glyph(g.id)}
          <div class="gpanel__motif">${esc(g.motif)}</div>
          <div class="gpanel__en">${esc(g.en)}</div>
          <div class="gpanel__ko">${esc(g.name)}</div>
          <p class="gpanel__lead">${esc(g.lead)}</p>
          <div class="gpanel__mem">${mem}</div>
          <a class="btn btn--sm gpanel__go" href="guilds.html#${esc(g.id)}" style="--b:var(--accent)">VIEW GUILD<span class="arr"></span></a>
        </div>
      </article>`;
      })
      .join('');
    const panels = $$('.gpanel', gp);
    const activate = (p) => {
      panels.forEach((x) => x.classList.toggle('is-active', x === p));
    };
    panels.forEach((p) => {
      p.addEventListener('mouseenter', () => { if (window.innerWidth > 860) activate(p); });
      p.addEventListener('focusin', () => activate(p));
      p.addEventListener('click', () => activate(p));
    });
    /* 활성 패널의 버튼이 글자색 대비를 지키도록 */
    gp.addEventListener('mouseover', () => {});
  }

  /* ---------- PICK UP (텐키) ---------- */
  const pk = $('#pick');
  const t = charOf('tenki');
  if (pk && t) {
    pk.innerHTML = `
      <div class="pick__stage" data-reveal>
        <div class="pick__ring"></div>
        <div class="pick__disc"></div>
        <div class="pick__stand">${imgBox(t.images.stand, { contain: true, alt: t.name })}</div>
      </div>
      <div data-reveal>
        <div class="pick__kicker">PICK UP · ${esc(guildOf(t.guild).en)}</div>
        <div class="pick__name"><b>${esc(t.en)}</b><span>${esc(t.name)}</span></div>
        <blockquote class="pick__quote">${esc(t.quote)}</blockquote>
        <div class="tags">${t.tags.map((x) => `<span class="tag">${esc(x)}</span>`).join('')}</div>
        <p class="pick__sum">${esc(t.summary)}</p>
        <div class="pick__btns">
          <a class="btn" href="character.html?id=${esc(t.id)}">PROFILE<span class="arr"></span></a>
          <a class="btn btn--ghost" href="viewer.html#${esc(t.id)}">VIEWER<span class="arr"></span></a>
        </div>
      </div>`;
  }

  /* ---------- 캐릭터 레일 ---------- */
  const rail = $('#rail');
  if (rail) {
    rail.innerHTML = D.characters.map(charCard).join('') + signalCard('NEW SIGNAL', '12명이 전부가 아니에요');
    const step = () => ((rail.querySelector('.char-card') || {}).offsetWidth || 240) + 16;
    const prev = $('#railPrev'), next = $('#railNext');
    if (prev) prev.addEventListener('click', () => rail.scrollBy({ left: -step() * 2, behavior: 'smooth' }));
    if (next) next.addEventListener('click', () => rail.scrollBy({ left: step() * 2, behavior: 'smooth' }));
  }

  /* ---------- 갤러리 티저 ---------- */
  const gg = $('#ggrid');
  if (gg) {
    const G = D.gallery;
    const picks = [
      G.find((x) => x.src.includes('tenki/illust-01')),
      G.find((x) => x.type === 'scene'),
      G.find((x) => x.src.includes('tenki/illust-02')),
      G.find((x) => x.type === 'selfie'),
      G.find((x) => x.type === 'item'),
      G.find((x) => x.src.includes('polaris/illust-01')),
    ].filter(Boolean);
    gg.innerHTML = picks
      .map((p, i) => `<a class="g g${i + 1}" href="gallery.html">${imgBox(p.src, { alt: p.title })}<span class="g__t">${esc(p.title)}</span></a>`)
      .join('');
  }
})();
