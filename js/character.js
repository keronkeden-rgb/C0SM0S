/* ==========================================================================
   C0SM0S — character.js  (character.html?id=tenki)
   캐릭터 개인 페이지. 데이터에서 읽어 그려요.
   값이 없는 칸은 COMING SOON 으로 표시돼요.
   ========================================================================== */
(function () {
  'use strict';
  const { $, esc, param, data: D, imgBox, glyph, ICON, charCard, guildOf, charOf } = window.UI;

  const mount = $('#cp');
  if (!mount) return;
  const c = charOf(param('id') || 'tenki');

  if (!c) {
    document.title = 'SIGNAL LOST | C0SM0S';
    mount.innerHTML = `<div class="wrap not-found"><h2>SIGNAL LOST</h2><p>찾는 캐릭터가 없어요. 주소를 확인하거나 목록에서 골라 주세요.</p><p style="margin-top:24px"><a class="btn" href="characters.html">ALL CHARACTERS<span class="arr"></span></a></p></div>`;
    return;
  }

  const g = guildOf(c.guild);
  const p = c.profile || {};
  const soon = '<span class="cls">COMING SOON</span>';
  const val = (v) => (v ? esc(v) : soon);
  document.title = `${c.en} (${c.name}) | C0SM0S`;
  const idx = D.characters.indexOf(c);
  const prev = D.characters[(idx - 1 + D.characters.length) % D.characters.length];
  const next = D.characters[(idx + 1) % D.characters.length];
  const mates = D.characters.filter((x) => x.guild === c.guild && x.id !== c.id);
  const list = (arr) => `<ul class="cp-list">${arr.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;

  const rows = [
    ['GUILD', esc(g.name) + ' <span style="color:var(--ice-3);margin-left:8px">' + esc(g.en) + '</span>'],
    ['RANK', esc(c.rank) + '급' + (c.worldRank ? ` · 세계 랭킹 ${c.worldRank}위` : '')],
    ['ROLE', esc(c.role)],
    ['AGE', val(p.age)],
    ['GENDER', val(p.gender)],
    ['BIRTHDAY', val(p.birthday)],
    ['HEIGHT', val(p.height)],
    ['HOME', val(p.home)],
    ['ABILITY', val(p.ability)],
  ];

  let main = `<div class="cp-block"><h2>SUMMARY</h2><p>${esc(c.summary)}</p></div>`;

  if (c.status === 'detail') {
    main += `<div class="cp-block"><h2>APPEARANCE</h2><p>${esc(c.appearance)}</p></div>`;
    main += `<div class="cp-block"><h2>PERSONALITY</h2>${list(c.personality)}${c.habit ? `<div class="cp-habit"><b>HABIT</b>${esc(c.habit)}</div>` : ''}</div>`;
    main += `<div class="cp-block"><h2>LIKES &amp; DISLIKES</h2><div class="cp-two"><div class="like"><h3>LIKES</h3>${list(c.likes)}</div><div class="dislike"><h3>DISLIKES</h3>${list(c.dislikes)}</div></div></div>`;
    if (c.abilityText) main += `<div class="cp-block"><h2>ABILITY</h2><p>${esc(c.abilityText)}</p></div>`;
    if (D.config.showPlayerNotes && c.playerNote) main += `<div class="cp-note"><b>PLAYER ONLY</b>${esc(c.playerNote)}</div>`;
    if (c.expressions && c.expressions.length) {
      main += `<div class="cp-block"><h2>EXPRESSIONS</h2><div class="expr">${c.expressions.map((e) => `<figure>${imgBox(e.src, { alt: e.label })}<figcaption>${esc(e.label)}</figcaption></figure>`).join('')}</div></div>`;
    }
  } else {
    main += `
      <div class="cp-draft">
        <b>PROFILE IN PROGRESS</b>
        <p>이 캐릭터의 상세 프로필은 준비 중이에요. 공개되는 대로 이곳에 추가돼요.</p>
        <div class="cp-bars">
          <span class="cls">APPEARANCE <span>COMING SOON</span></span>
          <span class="cls">PERSONALITY <span>COMING SOON</span></span>
          <span class="cls">ABILITY <span>COMING SOON</span></span>
        </div>
      </div>`;
  }

  main += `<div class="cp-block"><h2>ILLUSTRATIONS</h2><div class="il" id="il">${c.illusts
    .map((il, i) => {
      const ratio = ['3/4', '2/3', '4/5'][(i + c.id.length) % 3];
      return `<button type="button" data-i="${i}" aria-label="${esc(il.title)} 크게 보기">${imgBox(il.src, { ratio, alt: il.title })}<span class="t">${esc(il.title)}</span></button>`;
    })
    .join('')}</div></div>`;

  mount.dataset.accent = g.accent;
  mount.innerHTML = `
    <section class="cp-hero">
      <div class="cp-hero__key">${imgBox(c.images.key, { alt: '' })}</div>
      <div class="wrap cp-hero__in">
        <div class="cp-hero__txt">
          <a class="cp-back" href="characters.html">${ICON.left}ALL CHARACTERS</a>
          <div class="cp-guild">${glyph(g.id)}${esc(g.en)} · ${esc(c.role)}</div>
          <h1 class="cp-en">${esc(c.en)}</h1>
          <div class="cp-name">${esc(c.name)}<span class="rank" data-rank="${esc(c.rank)}">${esc(c.rank)}</span>${c.worldRank ? `<span class="tag tag--accent">WORLD RANK ${c.worldRank}</span>` : ''}${c.status === 'draft' ? '<span class="draft" style="margin-left:0">DRAFT</span>' : ''}</div>
          <p class="cp-quote">${c.quote ? '“' + esc(c.quote) + '”' : esc(c.tagline)}</p>
          <div class="tags">${(c.tags || []).map((t) => `<span class="tag">${esc(t)}</span>`).join('')}</div>
        </div>
        <div class="cp-hero__stand"><div class="ring"></div>${imgBox(c.images.stand, { contain: true, alt: c.name })}</div>
      </div>
    </section>

    <section class="section section--tight">
      <div class="wrap cp-body">
        <aside class="cp-side">
          <h2>PROFILE</h2>
          <dl class="ptable">${rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>
          <a class="btn btn--ghost" href="viewer.html#${esc(c.id)}">OPEN IN VIEWER<span class="arr"></span></a>
        </aside>
        <div class="cp-main">${main}</div>
      </div>
    </section>

    ${mates.length ? `
    <section class="mates"><div class="wrap">
      <div class="mates__head"><h2>${esc(g.en)}</h2><a href="guilds.html#${esc(g.id)}">VIEW GUILD</a></div>
      <div class="mates__grid">${mates.map(charCard).join('')}</div>
    </div></section>` : ''}

    <nav class="pager" aria-label="이전 다음 캐릭터">
      <a href="character.html?id=${esc(prev.id)}"><small>PREV</small><b>${esc(prev.en)}</b><span>${esc(prev.name)}</span></a>
      <a href="character.html?id=${esc(next.id)}"><small>NEXT</small><b>${esc(next.en)}</b><span>${esc(next.name)}</span></a>
    </nav>`;

  window.UI.watchImages(mount);

  /* 일러스트 → 라이트박스 */
  const il = $('#il');
  if (il) {
    const items = c.illusts.map((x, i) => ({ src: x.src, title: x.title, ratio: ['3/4', '2/3', '4/5'][(i + c.id.length) % 3], caption: c.name }));
    il.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (b) window.Lightbox.open(items, +b.dataset.i);
    });
  }
})();
