/* guilds.js — 길드별 보기 (탭 + 해시) */
(function () {
  const SV = window.SV, tabs = document.getElementById('tabs'), panel = document.getElementById('panel');

  tabs.innerHTML = SV.guilds.map(g =>
    `<button class="g-tab" role="tab" data-guild="${g.id}" data-id="${g.id}"><span class="en">${g.en}</span><span class="ko">${g.name}</span></button>`).join('');

  function render(id) {
    const g = SV.guild(id) || SV.guilds[0];
    SV.qsa('.g-tab', tabs).forEach(b => {
      const on = b.dataset.id === g.id;
      b.classList.toggle('on', on); b.setAttribute('aria-selected', on);
    });
    const members = SV.characters.filter(c => c.guild === g.id);
    const leader = SV.char(g.leader);
    // 길드마스터를 맨 앞으로
    members.sort((a, b) => (b.id === g.leader) - (a.id === g.leader) || a.no - b.no);

    panel.setAttribute('data-guild', g.id);
    panel.innerHTML = `
      <div class="gp-hero">${SV.ph(SV.p.guildCover(g.id), g.en + ' COVER', { guild: g.id })}
        <div class="gp-info">
          <div class="gp-emblem">${SV.ph(SV.p.guildEmblem(g.id), 'EMBLEM', { ar: '1/1', guild: g.id })}</div>
          <h2 class="gp-en">${g.en}</h2><div class="gp-name">${g.name}</div><p class="gp-tag">${SV.esc(g.tagline)}</p>
        </div></div>
      <p class="gp-desc">${SV.esc(g.desc)}</p>
      <div class="gp-facts"><span><b>CONCEPT</b>${SV.esc(g.concept)}</span>
        <span><b>MASTER</b>${leader ? leader.name : '???'}</span>
        <span><b>MEMBER</b>${members.length}+</span></div>
      <div class="gp-sub">MEMBERS</div>
      <div class="char-grid">${members.map(c => {
        const card = SV.charCard(c);
        return c.id === g.leader ? card.replace('</div>\n      <div class="cc-body">', '<span class="master-badge">MASTER</span></div>\n      <div class="cc-body">') : card;
      }).join('')}${SV.slotCard('NEW MEMBER ???')}</div>`;
  }

  tabs.addEventListener('click', e => {
    const b = e.target.closest('.g-tab'); if (!b) return;
    history.replaceState(null, '', '#' + b.dataset.id); render(b.dataset.id);
  });
  addEventListener('hashchange', () => render(location.hash.slice(1)));
  render(location.hash.slice(1));
})();
