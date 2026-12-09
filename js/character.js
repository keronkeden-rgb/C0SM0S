/* character.js — 캐릭터 개인 페이지 (?id=tenki) */
(function () {
  const SV = window.SV, app = document.getElementById('app');
  const list = SV.characters;
  const idx = Math.max(0, list.findIndex(c => c.id === SV.param('id')));
  const c = list[idx], g = SV.guild(c.guild);
  const prev = list[idx - 1], next = list[idx + 1];
  const E = SV.esc;

  document.title = `${c.en} (${c.name}) | C0SM0S`;
  document.body.dataset.guild = c.guild;

  const secs = []; // [id, label]
  const sec = (id, label, no, en, ko, html) => { secs.push([id, label]); return `<section class="cp-sec" id="${id}"><div class="container">${SV.sectionHead(no, en, ko)}${html}</div></section>`; };
  let n = 0; const num = () => SV.pad(++n);

  /* ---- 본문 섹션 ---- */
  let body = '';

  body += sec('profile', 'PROFILE', num(), 'PROFILE', '프로필', `<dl class="kv panel" style="padding:8px 24px;max-width:760px">${c.profile.map(r =>
    `<dt>${E(r[0])}</dt><dd class="${r[2] ? 'lock' : ''}">${E(r[1])}</dd>`).join('')}</dl>`);

  if (c.looks && c.looks.length)
    body += sec('looks', 'LOOKS', num(), 'APPEARANCE', '외형', `<div class="two-col"><ul class="list-dot reveal">${c.looks.map(t => `<li>${E(t)}</li>`).join('')}</ul>
      <div class="reveal">${SV.ph(SV.p.full(c.id).replace('full', 'detail'), c.en + ' DETAIL', { ar: '4/3', guild: c.guild })}</div></div>`);

  const traits = (c.traits || []).filter(t => t.t);
  if (traits.length || c.innerHint)
    body += sec('personality', 'PERSONALITY', num(), 'PERSONALITY', '성격', `<div class="trait-grid">${traits.map((t, i) =>
      `<article class="panel trait reveal"><h4 data-n="${SV.pad(i + 1)}">${E(t.h)}</h4><p>${E(t.t)}</p></article>`).join('')}</div>` +
      (c.innerHint ? `<div class="hint-box reveal">${E(c.innerHint)}</div>` : ''));

  if (c.ability)
    body += sec('ability', 'ABILITY', num(), 'ABILITY', '능력', `<div class="panel ability reveal"><span class="t-en" style="font-family:var(--font-d);font-size:11px;letter-spacing:.26em;color:var(--magenta)">SKILL</span>
      <h3>${E(c.ability.name)}</h3><p style="color:#c3ccee">${E(c.ability.desc)}</p>
      ${c.ability.points.length ? `<div class="pts tags">${c.ability.points.map(p => `<span class="tag">${E(p)}</span>`).join('')}</div>` : ''}</div>`);

  if (c.likes || c.dislikes || c.daily)
    body += sec('taste', 'TASTE', num(), 'TASTE & DAILY', '취향 · 일상', `<div class="two-col">
      ${c.likes ? `<div class="reveal"><div class="gp-sub en" style="letter-spacing:.2em;font-size:12px;margin-bottom:6px;color:var(--gold)">LIKE</div><ul class="list-dot">${c.likes.map(t => `<li>${E(t)}</li>`).join('')}</ul></div>` : ''}
      ${c.dislikes ? `<div class="reveal"><div class="en" style="letter-spacing:.2em;font-size:12px;margin-bottom:6px;color:var(--magenta)">DISLIKE</div><ul class="list-dot">${c.dislikes.map(t => `<li>${E(t)}</li>`).join('')}</ul></div>` : ''}</div>
      ${c.daily ? `<div class="reveal" style="margin-top:32px"><div class="en" style="letter-spacing:.2em;font-size:12px;margin-bottom:6px;color:var(--blue)">DAILY</div><ul class="list-dot">${c.daily.map(t => `<li>${E(t)}</li>`).join('')}</ul></div>` : ''}`);

  if (c.quotes)
    body += sec('voice', 'VOICE', num(), 'VOICE', '대사', c.quotes.map(q => `<p class="quote reveal">${E(q)}</p>`).join(''));

  /* 표정 / 일러스트 — 이미지는 있다고 가정 */
  const exprs = c.expressions || [];
  body += sec('illust', 'ILLUST', num(), 'ILLUST', '일러스트 · 표정',
    exprs.length
      ? `<div class="expr-grid">${exprs.map((x, i) => `<button class="expr reveal" data-i="${i}">${SV.ph(SV.p.expr(c.id, x.k), x.label, { ar: '1/1', guild: c.guild })}<span class="lb">${E(x.label)}</span></button>`).join('')}</div>`
      : `<div class="construct"><b>COMING SOON</b>표정 · 일러스트를 준비 중입니다.</div>`);

  if (c.relations && c.relations.length)
    body += sec('relations', 'RELATION', num(), 'RELATION', '관계', `<div class="rel-list">${c.relations.map(r => {
      const o = SV.char(r.id); if (!o) return '';
      return `<a class="panel rel hoverable reveal" data-guild="${o.guild}" href="character.html?id=${o.id}">${SV.ph(SV.p.portrait(o.id), o.en, { ar: '1/1', guild: o.guild })}
        <div><b>${o.name}</b>${SV.guildTag(o.guild)}<p>${E(r.text)}</p></div></a>`; }).join('')}</div>`);

  if (c.secrets)
    body += sec('secret', 'SECRET', num(), 'CLASSIFIED', '비밀', `<div class="secret reveal"><div class="lock">▮ LOCKED ▮</div><div class="num">${c.secrets}</div><p>공개되지 않은 설정이 ${c.secrets}건 있습니다.<br>대화를 통해 하나씩 알게 될지도 모릅니다.</p></div>`);

  if (c.detail === 'draft')
    body += `<section class="cp-sec"><div class="container"><div class="construct"><b>WORK IN PROGRESS</b>${c.name}의 상세 설정은 제작 중입니다. 곧 업데이트됩니다.</div></div></section>`;

  /* ---- 히어로 + 페이저 ---- */
  const pg = (o, cls, label) => o
    ? `<a class="panel hoverable ${cls}" data-guild="${o.guild}" href="character.html?id=${o.id}">${cls === 'next' ? '' : SV.ph(SV.p.portrait(o.id), o.en, { ar: '1/1', guild: o.guild })}<div><small>${label}</small><b>${o.name}</b></div>${cls === 'next' ? SV.ph(SV.p.portrait(o.id), o.en, { ar: '1/1', guild: o.guild }) : ''}</a>`
    : `<div class="end">${cls === 'next' ? 'NEXT SIGNAL ???' : 'FIRST'}</div>`;

  app.innerHTML = `
    <section class="cp-hero">
      <div class="cp-bg">${SV.ph(SV.p.banner(c.id), c.en + ' BANNER', { guild: c.guild, eager: true })}</div>
      <div class="container cp-inner">
        <div class="cp-text">
          <p class="crumb">HOME / <a href="characters.html">CHARACTER</a> / <b>${c.en}</b></p>
          <div class="cp-no">No.${SV.pad(c.no)}</div>
          <h1 class="cp-en">${c.en}</h1>
          <div class="cp-name">${c.name}</div>
          <div class="cp-title">${E(c.title)}</div>
          <div class="cp-meta">${SV.rankBadge(c.rank)}<a href="guilds.html#${g.id}">${SV.guildTag(c.guild)}</a></div>
          <div class="tags">${c.tags.map(t => `<span class="tag">${E(t)}</span>`).join('')}</div>
          <p class="cp-sum">${E(c.summary)}</p>
          <div class="btn-row"><a class="btn" href="viewer.html?id=${c.id}">VIEWER</a><a class="btn" href="gallery.html?c=${c.id}">GALLERY</a></div>
        </div>
        <div class="cp-art"><button id="zoom" aria-label="일러스트 확대">${SV.ph(SV.p.full(c.id), c.en + ' ILLUST', { cls: 'cutout', guild: c.guild, eager: true })}<span class="zoom">⤢ ZOOM</span></button></div>
      </div>
    </section>
    <nav class="anchor-nav" id="anchors"><div class="container">${secs.map(s => `<a href="#${s[0]}">${s[1]}</a>`).join('')}</div></nav>
    ${body}
    <div class="container"><div class="pager">${pg(prev, 'prev', '← PREV')}${pg(next, 'next', 'NEXT →')}</div></div>`;

  /* ---- 이벤트 ---- */
  const imgs = [{ src: SV.p.full(c.id), title: `${c.en} / ${c.name}`, cut: true }].concat(exprs.map(x => ({ src: SV.p.expr(c.id, x.k), title: `${c.name} — ${x.label}`, ar: '1/1' })));
  document.getElementById('zoom').addEventListener('click', () => SV.lightbox.open(imgs, 0));
  SV.qsa('.expr', app).forEach(b => b.addEventListener('click', () => SV.lightbox.open(imgs, +b.dataset.i + 1)));

  // 앵커 하이라이트
  const links = SV.qsa('#anchors a');
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-40% 0px -55% 0px' });
  SV.qsa('.cp-sec[id]', app).forEach(s => io.observe(s));

  SV.reveal();
})();
