/* viewer.js — 캐릭터 모아보기: 한 화면에 한 명, 스크롤/키보드/도트로 이동 */
(function () {
  const SV = window.SV, wrap = document.getElementById('vWrap'), dots = document.getElementById('vDots');
  const cnt = document.getElementById('vCount'), hint = document.getElementById('vHint');
  const list = SV.characters;

  wrap.innerHTML = list.map(c => {
    const g = SV.guild(c.guild);
    return `<section class="v-slide" id="c-${c.id}" data-guild="${c.guild}" data-id="${c.id}">
      <div class="v-bg">${SV.ph(SV.p.banner(c.id), c.en + ' BANNER', { guild: c.guild })}</div>
      <div class="v-big" aria-hidden="true">${c.en}</div>
      <div class="v-inner">
        <div class="v-text">
          <div class="v-no">No.${SV.pad(c.no)}</div>
          <h2 class="v-en">${c.en}</h2>
          <div class="v-name">${c.name}</div>
          <div class="v-title">${SV.esc(c.title)}</div>
          <div class="v-meta">${SV.rankBadge(c.rank)}${SV.guildTag(c.guild)}</div>
          <p class="v-sum">${SV.esc(c.summary)}</p>
          <div class="v-tags tags">${c.tags.map(t => `<span class="tag">${SV.esc(t)}</span>`).join('')}</div>
          <a class="btn" href="character.html?id=${c.id}">PROFILE</a>
        </div>
        <div class="v-art"><button class="ph-btn" data-id="${c.id}" aria-label="${c.name} 일러스트 확대">${SV.ph(SV.p.full(c.id), c.en + ' ILLUST', { ar: '3/4', guild: c.guild, eager: c.no <= 2 })}</button></div>
      </div></section>`;
  }).join('') + `<section class="v-slide v-last" id="c-next" data-guild="">
      <div class="v-text" style="text-align:center;max-width:560px;margin:0 auto">
        <div class="plus">+</div><div class="lead-en">TO BE<br>CONTINUED</div>
        <p>캐릭터는 12명이 전부가 아닙니다.<br>새로운 인물이 합류할 때까지 신호를 기다려 주세요.</p>
        <div class="btn-row"><a class="btn" href="characters.html">CHARACTER LIST</a><a class="btn" href="#c-${list[0].id}" data-top>BACK TO TOP</a></div>
      </div></section>`;

  dots.innerHTML = list.map(c => `<button class="v-dot" data-guild="${c.guild}" data-go="c-${c.id}" data-name="${c.en}" aria-label="${c.name}"></button>`).join('') +
    `<button class="v-dot empty" data-go="c-next" data-name="NEXT ???" aria-label="다음"></button>`;

  const slides = SV.qsa('.v-slide', wrap);
  let cur = 0;

  function setActive(i) {
    cur = i;
    slides.forEach((s, k) => s.classList.toggle('active', k === i));
    SV.qsa('.v-dot', dots).forEach((d, k) => d.classList.toggle('on', k === i));
    const isChar = i < list.length;
    cnt.innerHTML = `<b>${SV.pad(isChar ? list[i].no : list.length + 1)}</b><span>${isChar ? '/ ' + list.length + '+' : 'NEXT'}</span>`;
    if (isChar) { history.replaceState(null, '', '?id=' + list[i].id); document.title = list[i].en + ' | VIEWER | C0SM0S'; }
    if (i > 0) hint.classList.add('hide');
  }

  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting && e.intersectionRatio > .55) setActive(slides.indexOf(e.target));
  }), { root: wrap, threshold: [.55] });
  slides.forEach(s => io.observe(s));

  function go(i, instant) {
    i = Math.max(0, Math.min(slides.length - 1, i));
    wrap.style.scrollBehavior = instant ? 'auto' : '';
    slides[i].scrollIntoView();
    wrap.style.scrollBehavior = '';
  }

  dots.addEventListener('click', e => {
    const b = e.target.closest('.v-dot'); if (!b) return;
    go(slides.findIndex(s => s.id === b.dataset.go));
  });
  document.querySelector('[data-top]').addEventListener('click', e => { e.preventDefault(); go(0); });

  addEventListener('keydown', e => {
    if (document.querySelector('.lightbox.open')) return;
    if (['ArrowDown', 'PageDown', 'ArrowRight'].includes(e.key)) { e.preventDefault(); go(cur + 1); }
    if (['ArrowUp', 'PageUp', 'ArrowLeft'].includes(e.key)) { e.preventDefault(); go(cur - 1); }
    if (e.key === 'Home') go(0);
    if (e.key === 'End') go(slides.length - 1);
  });

  wrap.addEventListener('click', e => {
    const b = e.target.closest('.ph-btn'); if (!b) return;
    const c = SV.char(b.dataset.id);
    SV.lightbox.open([{ src: SV.p.full(c.id), title: c.en + ' / ' + c.name, ar: '3/4' }], 0);
  });

  // ?id=tenki 로 진입하면 해당 캐릭터부터
  const start = list.findIndex(c => c.id === SV.param('id'));
  setActive(Math.max(0, start));
  if (start > 0) requestAnimationFrame(() => go(start, true));
  wrap.focus({ preventScroll: true });
})();
