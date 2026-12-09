/* ==========================================================================
   C0SM0S — viewer.js  (viewer.html)
   캐릭터를 한 명씩 화면 한 장씩 스크롤해서 넘겨 보는 모아보기
   - 마우스 휠/터치 스크롤, ↑↓←→ PageUp/PageDown Home/End 키, 오른쪽 점 메뉴
   - 각 화면 왼쪽(오른쪽) 아래 버튼으로 입상 ↔ 개인 일러스트 전환
   - 주소 뒤에 #tenki 처럼 붙이면 해당 캐릭터에서 시작
   ========================================================================== */
(function () {
  'use strict';
  const { $, $$, esc, data: D, imgBox, glyph, ICON, guildOf, watchImages } = window.UI;

  const root = $('#viewer');
  if (!root) return;
  const ILLUST_RATIO = '2/3';

  const slides = D.characters.map((c, i) => {
    const g = guildOf(c.guild);
    const thumbs = ['ST', ...c.illusts.map((_, k) => String(k + 1).padStart(2, '0'))];
    return `
    <section class="vslide ${i % 2 ? 'is-flip' : ''}" id="v-${esc(c.id)}" data-id="${esc(c.id)}" data-accent="${esc(g.accent)}" aria-label="${esc(c.name)}">
      <div class="vslide__bg" aria-hidden="true">${esc(c.en)}</div>
      <div class="vslide__glow"></div>
      <div class="wrap vslide__in">
        <div class="vslide__stage">
          <div class="vframe">
            <div class="vframe__ring"></div>
            ${imgBox(c.images.stand, { contain: true, alt: c.name })}
          </div>
          <div class="vthumbs" role="group" aria-label="${esc(c.name)} 이미지 선택">
            ${thumbs.map((t, k) => `<button type="button" data-k="${k}" class="${k === 0 ? 'is-on' : ''}" aria-label="${k === 0 ? '입상' : '일러스트 ' + k}">${t}</button>`).join('')}
          </div>
        </div>
        <div class="vinfo">
          <div class="vinfo__meta">
            <span class="vinfo__guild">${glyph(g.id)}${esc(g.en)}</span>
            <span class="rank" data-rank="${esc(c.rank)}">${esc(c.rank)}</span>
            ${c.worldRank ? `<span class="tag tag--accent">WORLD RANK ${c.worldRank}</span>` : ''}
            ${c.status === 'draft' ? '<span class="draft" style="margin-left:0">DRAFT</span>' : ''}
          </div>
          <h2 class="vinfo__en">${esc(c.en)}</h2>
          <div class="vinfo__name">${esc(c.name)} <span style="color:var(--ice-3);font-size:14px;font-weight:500;margin-left:8px">${esc(c.role)}</span></div>
          <p class="vinfo__tag">${c.quote ? '“' + esc(c.quote) + '”' : esc(c.tagline)}</p>
          <p class="vinfo__sum">${esc(c.summary)}</p>
          <div class="vinfo__btns">
            <a class="btn" href="character.html?id=${esc(c.id)}">PROFILE<span class="arr"></span></a>
            <a class="btn btn--ghost" href="gallery.html?char=${esc(c.id)}">ILLUST<span class="arr"></span></a>
          </div>
        </div>
      </div>
    </section>`;
  });

  const last = `
    <section class="vslide vslide--signal" id="v-signal" aria-label="NEW SIGNAL">
      <div class="vsig-ring"></div><div class="vsig-ring"></div>
      <div class="wrap vslide__in">
        <div>
          <h2>NEW SIGNAL</h2>
          <p>${esc(D.config.totalNote)} 새로운 인물이 도착하면 이 뒤에 이어서 추가돼요.</p>
          <a class="btn" href="characters.html">ALL CHARACTERS<span class="arr"></span></a>
        </div>
      </div>
    </section>`;

  root.innerHTML = slides.join('') + last;

  const all = $$('.vslide', root);
  const total = D.characters.length;

  /* ---------- 입상 ↔ 일러스트 전환 ---------- */
  root.addEventListener('click', (e) => {
    const b = e.target.closest('.vthumbs button');
    if (!b) return;
    const slide = b.closest('.vslide');
    const c = D.characters.find((x) => x.id === slide.dataset.id);
    const k = +b.dataset.k;
    const frame = $('.vframe', slide);
    const cur = $('.img', frame);
    cur.outerHTML = k === 0
      ? imgBox(c.images.stand, { contain: true, alt: c.name })
      : imgBox(c.illusts[k - 1].src, { cls: 'img--illust', alt: c.illusts[k - 1].title });
    watchImages(frame);
    $$('.vthumbs button', slide).forEach((x) => x.classList.toggle('is-on', x === b));
  });

  /* ---------- HUD ---------- */
  const dots = $('#vdots'), cnt = $('#vcount'), prev = $('#vprev'), next = $('#vnext'), hint = $('#vhint');
  dots.innerHTML = all
    .map((s, i) => {
      const c = D.characters[i];
      const g = c && guildOf(c.guild);
      const col = g ? `var(--${g.accent})` : 'var(--magenta)';
      return `<button type="button" data-i="${i}" style="--dot:${col}" aria-label="${c ? esc(c.name) : 'NEW SIGNAL'}"><span>${c ? esc(c.en) : 'NEW SIGNAL'}</span></button>`;
    })
    .join('');
  const dotBtns = $$('button', dots);

  let cur = 0;
  function setCurrent(i) {
    cur = i;
    dotBtns.forEach((d, k) => d.classList.toggle('is-on', k === i));
    const c = D.characters[i];
    cnt.innerHTML = c
      ? `<b>${String(i + 1).padStart(2, '0')}</b><span>/ ${String(total).padStart(2, '0')}</span><i>${esc(guildOf(c.guild).en)}</i>`
      : `<b>+</b><span>NEW</span><i>SIGNAL</i>`;
    prev.disabled = i === 0;
    next.disabled = i === all.length - 1;
    const id = c ? c.id : 'signal';
    if (location.hash.slice(1) !== id) history.replaceState(null, '', '#' + id);
  }

  function go(i, instant) {
    i = Math.max(0, Math.min(all.length - 1, i));
    root.scrollTo({ top: all[i].offsetTop, behavior: instant ? 'instant' : 'smooth' });
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) setCurrent(all.indexOf(en.target));
      });
    },
    { root, threshold: 0.6 }
  );
  all.forEach((s) => io.observe(s));

  dots.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (b) go(+b.dataset.i);
  });
  prev.addEventListener('click', () => go(cur - 1));
  next.addEventListener('click', () => go(cur + 1));

  document.addEventListener('keydown', (e) => {
    if (e.target.closest('input, select, textarea')) return;
    const k = e.key;
    if (k === 'ArrowDown' || k === 'PageDown' || k === 'ArrowRight') { e.preventDefault(); go(cur + 1); }
    else if (k === 'ArrowUp' || k === 'PageUp' || k === 'ArrowLeft') { e.preventDefault(); go(cur - 1); }
    else if (k === 'Home') { e.preventDefault(); go(0); }
    else if (k === 'End') { e.preventDefault(); go(all.length - 1); }
  });

  root.addEventListener('scroll', () => hint && hint.classList.add('is-gone'), { passive: true, once: true });

  /* 해시로 시작 위치 지정 */
  const start = () => {
    const id = location.hash.slice(1);
    const idx = all.findIndex((s) => s.id === 'v-' + id);
    go(idx >= 0 ? idx : 0, true);
    setCurrent(idx >= 0 ? idx : 0);
  };
  window.addEventListener('hashchange', () => {
    const idx = all.findIndex((s) => s.id === 'v-' + location.hash.slice(1));
    if (idx >= 0 && idx !== cur) go(idx);
  });
  start();
  root.focus({ preventScroll: true });
  prev.innerHTML = ICON.up;
  next.innerHTML = ICON.down;
})();
