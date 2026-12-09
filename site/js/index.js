/* index.js — 메인 페이지 렌더링 */
(function () {
  const SV = window.SV, $ = id => document.getElementById(id);

  $('heroBg').innerHTML = SV.ph(SV.p.kv, 'KEY VISUAL', { eager: true });
  $('heroCatch').textContent = SV.site.catch;

  $('newsHead').innerHTML = SV.sectionHead('01', 'NEWS', '새로운 소식');
  $('newsList').innerHTML = SV.notices.map(n =>
    `<li><span class="news-date">${n.date}</span><span class="news-tag" data-t="${n.tag}">${n.tag}</span><span class="news-text">${SV.esc(n.text)}</span></li>`).join('');

  $('contentsHead').innerHTML = SV.sectionHead('02', 'CONTENTS', '사이트 안내');
  const menus = [
    ['world.html', '01', 'WORLD', '세계관과 용어, 랭크 체계를 소개합니다.'],
    ['guilds.html', '02', 'GUILD', '세 개의 길드와 소속 센티넬을 살펴봅니다.'],
    ['characters.html', '03', 'CHARACTER', '캐릭터 목록과 개인 프로필 페이지.'],
    ['viewer.html', '04', 'VIEWER', '한 명씩 스크롤하며 일러스트로 만나보세요.'],
    ['gallery.html', '05', 'GALLERY', '일러스트, 표정, 셀카, 풍경, 소품 모음.']
  ];
  $('menuGrid').innerHTML = menus.map(m =>
    `<a class="panel menu-card hoverable reveal" href="${m[0]}"><div class="mc-no">${m[1]}</div><h3>${m[2]}</h3><p>${m[3]}</p><span class="arrow">›</span></a>`).join('');

  $('guildHead').innerHTML = SV.sectionHead('03', 'GUILD', '길드');
  $('guildCards').innerHTML = SV.guilds.map(g => {
    const n = SV.characters.filter(c => c.guild === g.id).length;
    return `<a class="panel g-card reveal" data-guild="${g.id}" href="guilds.html#${g.id}">
      ${SV.ph(SV.p.guildCover(g.id), g.en + ' COVER', { guild: g.id })}
      <div class="g-body"><div class="g-en">${g.en}</div><div class="g-name">${g.name}</div>
        <p class="g-tag">${SV.esc(g.tagline)}</p>
        <div class="g-meta"><span>CONCEPT <b>${SV.esc(g.concept)}</b></span><span>MEMBER <b>${n}+</b></span></div></div></a>`;
  }).join('');

  $('charHead').innerHTML = SV.sectionHead('04', 'CHARACTER', '캐릭터');
  $('charRail').innerHTML = SV.characters.map(c => SV.charCard(c)).join('') + SV.slotCard('SIGNAL WAITING');

  $('galleryHead').innerHTML = SV.sectionHead('05', 'GALLERY', '갤러리');
  $('galStrip').innerHTML = SV.gallery.slice(0, 6).map((g, i) =>
    `<button data-i="${i}" aria-label="${SV.esc(g.title)}">${SV.ph(g.src, g.title, { ar: '1/1' })}</button>`).join('');
  $('galStrip').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    SV.lightbox.open(SV.gallery.slice(0, 6), +b.dataset.i);
  });

  SV.reveal();
})();
