/* world.js */
(function () {
  const SV = window.SV, $ = id => document.getElementById(id);
  $('h1').innerHTML = SV.sectionHead('01', 'INTRODUCTION', '소개');
  $('h2').innerHTML = SV.sectionHead('02', 'TERMS', '용어');
  $('h3').innerHTML = SV.sectionHead('03', 'RANK', '랭크');
  $('h4').innerHTML = SV.sectionHead('04', 'GUILDS', '길드');
  $('h5').innerHTML = SV.sectionHead('05', 'PLACES', '장소');

  $('worldImg').innerHTML = SV.ph('assets/img/world/world_main.webp', 'WORLD ILLUST', { ar: '4/3' });
  $('pl1').innerHTML = SV.ph('assets/img/gallery/scene_arbel_night.webp', 'ARBEL CITY', { ar: '16/10' });
  $('pl2').innerHTML = SV.ph('assets/img/gallery/scene_dungeon.webp', 'DUNGEON', { ar: '16/10' });

  $('rankList').innerHTML = SV.ranks.map(r => {
    const who = SV.characters.filter(c => c.rank === r.r).map(c => c.name).join(' · ');
    const dim = r.desc === '준비 중' || r.r === '…';
    return `<div class="rank-row reveal ${dim ? 'dim' : ''}" data-rank="${r.r}"><span class="r">${r.r}</span>
      <div><div class="d">${SV.esc(r.desc)}</div>${who ? `<div class="who">${who}</div>` : ''}</div></div>`;
  }).join('');

  $('wgList').innerHTML = SV.guilds.map(g => `<a class="panel wg hoverable reveal" data-guild="${g.id}" href="guilds.html#${g.id}">
    <div class="en">${g.en}</div><div class="muted" style="font-size:13px">${g.name}</div><p>${SV.esc(g.desc)}</p><div class="con">CONCEPT · ${SV.esc(g.concept)}</div></a>`).join('');
  SV.reveal();
})();
