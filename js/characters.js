/* ==========================================================================
   C0SM0S — characters.js  (characters.html)
   길드 칩 · 검색 · 등급 필터 · 정렬
   ========================================================================== */
(function () {
  'use strict';
  const { $, $$, esc, data: D, charCard, signalCard, guildOf } = window.UI;

  const grid = $('#cgrid');
  if (!grid) return;

  const chips = $('#gchips'), q = $('#q'), rankSel = $('#rank'), sortSel = $('#sort'), count = $('#ccount'), empty = $('#cempty');
  const state = { guild: 'all', q: '', rank: 'all', sort: 'default' };
  const rankOrder = D.ranks.map((r) => r.id);

  /* 길드 칩 */
  chips.innerHTML =
    `<button type="button" class="chip is-active" data-g="all">ALL <small>${D.characters.length}</small></button>` +
    D.guilds
      .map((g) => `<button type="button" class="chip" data-g="${esc(g.id)}" data-accent="${esc(g.accent)}">${esc(g.en)} <small>${D.characters.filter((c) => c.guild === g.id).length}</small></button>`)
      .join('');

  /* 등급 필터는 실제 존재하는 등급만 */
  const ranks = [...new Set(D.characters.map((c) => c.rank))].sort((a, b) => rankOrder.indexOf(a) - rankOrder.indexOf(b));
  rankSel.innerHTML = '<option value="all">등급 전체</option>' + ranks.map((r) => `<option value="${esc(r)}">${esc(r)}급</option>`).join('');

  function apply() {
    const v = state.q.toLowerCase();
    let rows = D.characters.filter((c) => {
      if (state.guild !== 'all' && c.guild !== state.guild) return false;
      if (state.rank !== 'all' && c.rank !== state.rank) return false;
      if (v && ![c.name, c.en, c.tagline, (c.tags || []).join(' ')].join(' ').toLowerCase().includes(v)) return false;
      return true;
    });
    if (state.sort === 'name') rows = rows.slice().sort((a, b) => a.name.localeCompare(b.name, 'ko'));
    if (state.sort === 'rank') rows = rows.slice().sort((a, b) => rankOrder.indexOf(a.rank) - rankOrder.indexOf(b.rank));
    if (state.sort === 'open') rows = rows.slice().sort((a, b) => (b.status === 'detail') - (a.status === 'detail'));

    const filtered = state.guild !== 'all' || state.rank !== 'all' || v;
    grid.innerHTML = rows.map(charCard).join('') + (filtered ? '' : signalCard('NEW SIGNAL', '12명이 전부가 아니에요'));
    empty.classList.toggle('is-on', rows.length === 0);
    count.innerHTML = `<b>${rows.length}</b> / ${D.characters.length} CHARACTERS`;
  }

  chips.addEventListener('click', (e) => {
    const b = e.target.closest('.chip');
    if (!b) return;
    state.guild = b.dataset.g;
    $$('.chip', chips).forEach((x) => x.classList.toggle('is-active', x === b));
    apply();
  });
  q.addEventListener('input', () => { state.q = q.value.trim(); apply(); });
  rankSel.addEventListener('change', () => { state.rank = rankSel.value; apply(); });
  sortSel.addEventListener('change', () => { state.sort = sortSel.value; apply(); });

  /* 하단 '새 신호' 영역 */
  const sg = $('#signalsGrid');
  if (sg) sg.innerHTML = [1, 2, 3, 4].map(() => signalCard('NEW SIGNAL', '아직 도착하지 않은 신호')).join('');

  apply();
})();
