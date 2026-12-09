/* ==========================================================================
   C0SM0S — world.js  (world.html)
   랭크 사다리 · 랭킹전 시뮬레이터 · 지도 범례 · 용어집 · 사이드 인덱스
   ========================================================================== */
(function () {
  'use strict';
  const { $, $$, esc, data: D } = window.UI;

  /* ---------- 랭크 사다리 ---------- */
  const ladder = $('#ladder');
  if (ladder) {
    ladder.innerHTML = D.ranks
      .map((r, i) => `<div class="ladder__row" data-r="${esc(r.id)}" style="--w:${Math.max(18, 100 - i * 10)}%"><b>${esc(r.title)}</b><p>${esc(r.desc)}</p><span>${esc(r.note)}</span></div>`)
      .join('');
  }

  /* ---------- 랭킹전 시뮬레이터 ----------
     규칙: 같은 등급끼리만 도전 가능 / 도전자가 이기면 그 순위를 차지하고,
           사이에 낀 사람들이 모두 한 단계씩 내려감 / 도전은 거절할 수 있음 */
  const list = $('#simList');
  if (list) {
    const names = 'ABCDEFGHIJ'.split('');
    let order = names.slice();
    let ch = null, df = null;
    const step = $('#simStep'), log = $('#simLog');
    const bWin = $('#simWin'), bLose = $('#simLose'), bRef = $('#simRefuse'), bReset = $('#simReset');

    const pos = (k) => order.indexOf(k);
    const nm = (k) => `Sentinel ${k}`;

    function render(animate) {
      const before = {};
      if (animate) $$('.sim__row', list).forEach((r) => (before[r.dataset.k] = r.getBoundingClientRect().top));
      list.innerHTML = order
        .map(
          (k, i) => `<button type="button" class="sim__row ${k === ch ? 'is-ch' : ''} ${k === df ? 'is-df' : ''}" data-k="${k}">
            <span class="no">${String(i + 1).padStart(2, '0')}</span><span class="nm">${nm(k)}</span><span class="tg">${k === ch ? '도전자' : k === df ? '방어자' : ''}</span></button>`
        )
        .join('');
      if (animate && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        $$('.sim__row', list).forEach((r) => {
          const d = before[r.dataset.k] - r.getBoundingClientRect().top;
          if (d) r.animate([{ transform: `translateY(${d}px)` }, { transform: 'none' }], { duration: 450, easing: 'cubic-bezier(.22,.7,.2,1)' });
        });
      }
      const ready = ch && df;
      [bWin, bLose, bRef].forEach((b) => (b.disabled = !ready));
      step.innerHTML = !ch
        ? '<strong>1.</strong> 도전할 센티넬을 골라 주세요.'
        : !df
        ? `<strong>2.</strong> ${nm(ch)}가 도전할 상대를 골라 주세요. 자기보다 높은 순위만 고를 수 있어요.`
        : `<strong>3.</strong> ${nm(ch)} → ${nm(df)}. 결과를 골라 주세요.`;
    }

    list.addEventListener('click', (e) => {
      const row = e.target.closest('.sim__row');
      if (!row) return;
      const k = row.dataset.k;
      if (k === ch) { ch = null; df = null; }
      else if (!ch) { ch = k; }
      else if (!df) {
        if (pos(k) < pos(ch)) df = k;
        else { log.innerHTML = '자기보다 <em>높은</em> 순위의 상대를 골라 주세요.'; return; }
      } else { ch = k; df = null; }
      log.textContent = '';
      render(false);
    });

    const done = (msg) => { ch = null; df = null; log.innerHTML = msg; render(true); };

    bWin.addEventListener('click', () => {
      const ci = pos(ch), di = pos(df), moved = ci - di;
      order.splice(ci, 1);
      order.splice(di, 0, ch);
      done(`${nm(ch)}가 이겨서 <em>${di + 1}위</em>가 됐어요. 방어자를 포함해 사이에 있던 ${moved}명이 한 단계씩 내려갔어요.`);
    });
    bLose.addEventListener('click', () => done('도전이 실패했어요. 순위는 그대로예요.'));
    bRef.addEventListener('click', () => done('방어자가 도전을 <em>거절</em>했어요. 도전은 거절할 수 있고, 순위는 그대로예요.'));
    bReset.addEventListener('click', () => { order = names.slice(); done('처음 순위로 되돌렸어요.'); });

    render(false);
  }

  /* ---------- 지도 범례 ---------- */
  const legend = $('#mapLegend');
  if (legend) {
    legend.innerHTML = D.guilds
      .map((g) => `<a href="guilds.html#${esc(g.id)}" data-accent="${esc(g.accent)}"><b>${esc(g.en)}</b><span>${esc(g.lead)}</span></a>`)
      .join('');
  }

  /* ---------- 용어집 ---------- */
  const gl = $('#gloss'), q = $('#glossQ');
  if (gl) {
    const draw = () => {
      const v = (q ? q.value : '').trim().toLowerCase();
      const rows = D.glossary.filter((g) => !v || [g.term, g.en, g.desc].join(' ').toLowerCase().includes(v));
      gl.innerHTML = rows.length
        ? rows.map((g) => `<div class="gloss__i"><b>${esc(g.term)}</b><i>${esc(g.en)}</i>${g.draft ? '<span class="draft">DRAFT</span>' : ''}<p>${esc(g.desc)}</p></div>`).join('')
        : '<div class="gloss__empty">검색 결과가 없어요. 다른 단어로 찾아보세요.</div>';
    };
    if (q) q.addEventListener('input', draw);
    draw();
  }

  /* ---------- 사이드 인덱스 하이라이트 ---------- */
  const links = $$('.windex a');
  if (links.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) links.forEach((l) => l.classList.toggle('is-active', l.getAttribute('href') === '#' + en.target.id));
        });
      },
      { rootMargin: '-30% 0px -62% 0px' }
    );
    links.forEach((l) => { const s = $(l.getAttribute('href')); if (s) io.observe(s); });
  }
})();
