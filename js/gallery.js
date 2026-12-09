/* ==========================================================================
   C0SM0S — gallery.js  (gallery.html)
   종류(일러스트/풍경/소품/셀카) × 캐릭터 필터. 클릭하면 크게 봐요.
   주소 뒤에 ?char=tenki 를 붙이면 그 캐릭터만 보여요.
   ========================================================================== */
(function () {
  'use strict';
  const { $, $$, esc, param, data: D, imgBox, charOf } = window.UI;

  const grid = $('#masonry');
  if (!grid) return;
  const chips = $('#gtypes'), sel = $('#gchar'), count = $('#gcount'), empty = $('#gempty');

  const state = { type: 'all', char: charOf(param('char') || '') ? param('char') : 'all' };

  chips.innerHTML = D.galleryTypes
    .map((t) => `<button type="button" class="chip ${t.id === 'all' ? 'is-active' : ''}" data-t="${esc(t.id)}">${esc(t.label)} <small>${esc(t.ko)}</small></button>`)
    .join('');
  sel.innerHTML = '<option value="all">캐릭터 전체</option>' + D.characters.map((c) => `<option value="${esc(c.id)}">${esc(c.name)} · ${esc(c.en)}</option>`).join('');
  sel.value = state.char;

  let shown = [];
  function apply() {
    shown = D.gallery.filter((it) => (state.type === 'all' || it.type === state.type) && (state.char === 'all' || (it.chars || []).includes(state.char)));
    grid.innerHTML = shown
      .map((it, i) => {
        const label = (D.galleryTypes.find((t) => t.id === it.type) || {}).label || '';
        return `<button type="button" class="gi" data-i="${i}" aria-label="${esc(it.title)} 크게 보기">${imgBox(it.src, { ratio: it.ratio || '3/4', alt: it.title })}<span class="gi__cap"><b>${esc(it.title)}</b><i>${esc(label)}</i></span></button>`;
      })
      .join('');
    empty.classList.toggle('is-on', shown.length === 0);
    count.innerHTML = `<b>${shown.length}</b> IMAGES`;
    window.UI.watchImages(grid);
  }

  chips.addEventListener('click', (e) => {
    const b = e.target.closest('.chip');
    if (!b) return;
    state.type = b.dataset.t;
    $$('.chip', chips).forEach((x) => x.classList.toggle('is-active', x === b));
    apply();
  });
  sel.addEventListener('change', () => { state.char = sel.value; apply(); });
  grid.addEventListener('click', (e) => {
    const b = e.target.closest('.gi');
    if (!b) return;
    window.Lightbox.open(
      shown.map((it) => ({ src: it.src, title: it.title, ratio: it.ratio || '3/4' })),
      +b.dataset.i
    );
  });

  apply();
})();
