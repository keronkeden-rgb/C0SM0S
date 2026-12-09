/* ==========================================================================
   C0SM0S — lightbox.js
   일러스트를 크게 보는 창. 갤러리 페이지와 캐릭터 개인 페이지에서 같이 써요.
   사용법: Lightbox.open([{ src, title, ratio }], 시작인덱스)
   조작  : ← → 키 / 화살표 버튼 / 터치 스와이프 / ESC
   ========================================================================== */
(function () {
  'use strict';

  let root, stage, cap, count, items = [], idx = 0, lastFocus = null, startX = 0;

  function build() {
    if (root) return;
    const { ICON } = window.UI;
    root = document.createElement('div');
    root.className = 'lb';
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'true');
    root.setAttribute('aria-label', '이미지 크게 보기');
    root.innerHTML = `
      <div class="lb__stage"></div>
      <div class="lb__bar"><div class="lb__cap"></div><div class="lb__count"></div></div>
      <button class="lb__btn lb__close" aria-label="닫기">${ICON.close}</button>
      <button class="lb__btn lb__prev" aria-label="이전">${ICON.left}</button>
      <button class="lb__btn lb__next" aria-label="다음">${ICON.right}</button>`;
    document.body.appendChild(root);
    stage = root.querySelector('.lb__stage');
    cap = root.querySelector('.lb__cap');
    count = root.querySelector('.lb__count');

    root.querySelector('.lb__close').addEventListener('click', close);
    root.querySelector('.lb__prev').addEventListener('click', () => go(-1));
    root.querySelector('.lb__next').addEventListener('click', () => go(1));
    stage.addEventListener('click', (e) => { if (e.target === stage) close(); });
    root.addEventListener('touchstart', (e) => { startX = e.changedTouches[0].clientX; }, { passive: true });
    root.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
    }, { passive: true });
    document.addEventListener('keydown', (e) => {
      if (!root.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft') go(-1);
      else if (e.key === 'ArrowRight') go(1);
    });
  }

  function render() {
    const it = items[idx];
    const { imgBox, esc } = window.UI;
    stage.innerHTML = imgBox(it.src, { ratio: it.ratio || '3/4', alt: it.title });
    cap.innerHTML = `<strong>${esc(it.title || '')}</strong>${esc(it.caption || '')}`;
    count.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`;
    window.UI.watchImages(stage);
    // 앞뒤 이미지를 미리 불러둬요
    [idx - 1, idx + 1].forEach((i) => {
      if (items[i]) { const im = new Image(); im.src = items[i].src; }
    });
  }

  function go(d) {
    if (!items.length) return;
    idx = (idx + d + items.length) % items.length;
    render();
  }

  function open(list, start = 0) {
    build();
    items = list;
    idx = Math.max(0, Math.min(start, list.length - 1));
    lastFocus = document.activeElement;
    render();
    root.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    root.querySelector('.lb__close').focus();
  }

  function close() {
    root.classList.remove('is-open');
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  window.Lightbox = { open, close };
})();
