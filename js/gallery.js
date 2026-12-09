/* gallery.js — 종류 / 캐릭터 필터 + 라이트박스 */
(function () {
  const SV = window.SV, $ = id => document.getElementById(id);
  const state = { type: 'all', c: SV.char(SV.param('c')) ? SV.param('c') : 'all' };
  const label = k => (SV.galleryTypes.find(t => t.k === k) || {}).label || k;

  // 갤러리에 등장하는 캐릭터만 칩으로
  const appear = SV.characters.filter(c => SV.gallery.some(g => g.chars.includes(c.id)));

  $('fType').innerHTML = SV.galleryTypes.map(t => `<button class="chip" data-k="type" data-v="${t.k}">${t.label}</button>`).join('');
  $('fChar').innerHTML = `<button class="chip" data-k="c" data-v="all">CHARACTER ALL</button>` +
    appear.map(c => `<button class="chip" data-k="c" data-v="${c.id}">${c.name}</button>`).join('');

  let shown = [];
  function render() {
    shown = SV.gallery.filter(g => (state.type === 'all' || g.type === state.type) && (state.c === 'all' || g.chars.includes(state.c)));
    $('masonry').innerHTML = shown.map((g, i) =>
      `<button class="g-item" data-i="${i}" aria-label="${SV.esc(g.title)}">${SV.ph(g.src, g.title, { ar: g.ar })}
        <span class="cap"><span>${label(g.type)}</span><b>${SV.esc(g.title)}</b></span></button>`).join('');
    $('empty').hidden = shown.length > 0;
    $('gCount').textContent = shown.length + ' IMAGES';
    SV.qsa('.chip').forEach(b => b.classList.toggle('on', state[b.dataset.k] === b.dataset.v));
  }

  document.querySelector('.filters').addEventListener('click', e => {
    const b = e.target.closest('.chip'); if (!b) return;
    state[b.dataset.k] = b.dataset.v; render();
  });
  $('masonry').addEventListener('click', e => {
    const b = e.target.closest('.g-item'); if (!b) return;
    SV.lightbox.open(shown, +b.dataset.i);
  });
  render();
})();
