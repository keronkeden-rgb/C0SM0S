/* characters.js — 캐릭터 목록 (길드/랭크/검색 필터) */
(function () {
  const SV = window.SV, $ = id => document.getElementById(id);
  const state = { guild: 'all', rank: 'all', q: '' };
  const ranks = ['SSS', 'SS', 'S', 'B'];

  $('cnt').textContent = SV.characters.length;
  $('fGuild').innerHTML = `<button class="chip on" data-k="guild" data-v="all">ALL</button>` +
    SV.guilds.map(g => `<button class="chip" data-guild="${g.id}" data-k="guild" data-v="${g.id}">${g.en}</button>`).join('');
  $('fRank').innerHTML = `<button class="chip on" data-k="rank" data-v="all">RANK ALL</button>` +
    ranks.map(r => `<button class="chip" data-k="rank" data-v="${r}">${r}</button>`).join('');

  function render() {
    const q = state.q.trim().toLowerCase();
    const list = SV.characters.filter(c =>
      (state.guild === 'all' || c.guild === state.guild) &&
      (state.rank === 'all' || c.rank === state.rank) &&
      (!q || c.name.toLowerCase().includes(q) || c.en.toLowerCase().includes(q)));
    const showSlots = state.guild === 'all' && state.rank === 'all' && !q;
    $('grid').innerHTML = list.map(c => SV.charCard(c)).join('') + (showSlots ? SV.slotCard('SIGNAL WAITING') + SV.slotCard('SIGNAL WAITING') : '');
    $('empty').hidden = list.length > 0;
  }

  document.querySelector('.filters').addEventListener('click', e => {
    const b = e.target.closest('.chip'); if (!b) return;
    state[b.dataset.k] = b.dataset.v;
    SV.qsa(`.chip[data-k="${b.dataset.k}"]`).forEach(x => x.classList.toggle('on', x === b));
    render();
  });
  $('q').addEventListener('input', e => { state.q = e.target.value; render(); });
  render();
})();
