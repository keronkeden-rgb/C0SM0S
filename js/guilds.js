/* ==========================================================================
   C0SM0S — guilds.js  (guilds.html)
   길드 탭 · 길드 상세 · 소속 캐릭터 · 길드 비교표
   주소 뒤에 #eclipse / #spica / #mabon 을 붙이면 해당 길드가 바로 열려요.
   ========================================================================== */
(function () {
  'use strict';
  const { $, $$, esc, data: D, imgBox, glyph, charCard, guildOf, charOf } = window.UI;

  const tabs = $('#gtabs'), view = $('#gview'), cmp = $('#compare');
  if (!tabs || !view) return;

  tabs.innerHTML = D.guilds
    .map(
      (g) => `<button type="button" class="gtab" role="tab" data-id="${esc(g.id)}" data-accent="${esc(g.accent)}" aria-controls="gview">
        ${glyph(g.id)}<div><b>${esc(g.en)}</b><span>${esc(g.name)} · ${esc(g.motif)}</span></div></button>`
    )
    .join('');

  function show(id, swap) {
    const g = guildOf(id) || D.guilds[0];
    $$('.gtab', tabs).forEach((t) => {
      const on = t.dataset.id === g.id;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', on);
    });
    view.dataset.accent = g.accent;
    view.innerHTML = `
      <div class="gview__hero">
        ${imgBox(g.banner, { alt: g.name })}
        <div class="gview__txt">
          ${glyph(g.id)}
          <div class="gview__motif">${esc(g.motif)}</div>
          <h2 class="gview__en">${esc(g.en)}</h2>
          <div class="gview__ko">${esc(g.name)}</div>
          <p class="gview__lead">${esc(g.lead)}</p>
          <p class="gview__desc">${esc(g.desc)}</p>
        </div>
      </div>
      <div class="gspecs">${g.specs.map((s) => `<div class="gspec"><b>${esc(s.label)}</b><p>${esc(s.value)}</p></div>`).join('')}</div>
      <div class="gmem-head"><h2>MEMBERS</h2><span>길드원 ${g.members.length}명 · 앞으로 더 늘어날 수 있어요</span></div>
      <div class="gmem">${g.members.map((m) => charCard(charOf(m))).join('')}</div>`;

    /* 길드마스터 표시 */
    const m = $(`.gmem .char-card[data-id="${g.master}"]`, view);
    if (m) m.insertAdjacentHTML('beforeend', '<span class="tag tag--accent gmem__master" style="background:rgba(5,6,15,.8)">GUILD MASTER</span>');

    if (swap) {
      view.classList.remove('is-swap');
      void view.offsetWidth;
      view.classList.add('is-swap');
    }
  }

  tabs.addEventListener('click', (e) => {
    const t = e.target.closest('.gtab');
    if (!t) return;
    history.replaceState(null, '', '#' + t.dataset.id);
    show(t.dataset.id, true);
  });
  window.addEventListener('hashchange', () => show(location.hash.slice(1), true));
  show(location.hash.slice(1) || D.guilds[0].id, false);

  /* ---------- 비교표 ---------- */
  if (cmp) {
    const labels = D.guilds[0].specs.map((s) => s.label);
    cmp.innerHTML = `
      <table>
        <thead><tr><th></th>${D.guilds.map((g) => `<th>${esc(g.en)}</th>`).join('')}</tr></thead>
        <tbody>
          <tr><th scope="row">MOTIF</th>${D.guilds.map((g) => `<td>${esc(g.motif)}</td>`).join('')}</tr>
          ${labels.map((l, i) => `<tr><th scope="row">${esc(l)}</th>${D.guilds.map((g) => `<td>${esc((g.specs[i] || {}).value || '-')}</td>`).join('')}</tr>`).join('')}
          <tr><th scope="row">MASTER</th>${D.guilds.map((g) => `<td>${esc(charOf(g.master).name)} <span style="color:var(--ice-3)">(${esc(charOf(g.master).rank)})</span></td>`).join('')}</tr>
        </tbody>
      </table>`;
  }
})();
