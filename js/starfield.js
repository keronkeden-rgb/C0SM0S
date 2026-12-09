/* ==========================================================================
   C0SM0S — starfield.js
   배경 별빛. 느리게 반짝이고, 스크롤에 따라 아주 조금 움직이고,
   가끔 별똥별이 하나 지나가요. (움직임 줄이기 설정이면 정지 화면으로 그려요)
   ========================================================================== */
(function () {
  'use strict';

  const canvas = document.getElementById('starfield');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let w = 0, h = 0, dpr = 1, stars = [], shoot = null, scrollY = 0, nextShoot = 0;
  const TINTS = ['232,236,255', '232,236,255', '232,236,255', '185,205,255', '255,210,63', '255,61,154'];

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.round((w * h) / 9000);
    stars = Array.from({ length: Math.min(count, 220) }, () => {
      const layer = Math.random();
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        r: 0.4 + layer * 1.1,
        layer,
        phase: Math.random() * Math.PI * 2,
        speed: 0.4 + Math.random() * 1.2,
        tint: TINTS[(Math.random() * TINTS.length) | 0],
      };
    });
  }

  function draw(t) {
    ctx.clearRect(0, 0, w, h);
    for (const s of stars) {
      const tw = reduce ? 0.75 : 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(t * 0.001 * s.speed + s.phase));
      let y = (s.y - scrollY * 0.06 * s.layer) % h;
      if (y < 0) y += h;
      ctx.beginPath();
      ctx.fillStyle = `rgba(${s.tint},${(tw * (0.35 + s.layer * 0.6)).toFixed(3)})`;
      ctx.arc(s.x, y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    if (!reduce) {
      if (!shoot && t > nextShoot) {
        shoot = { x: Math.random() * w * 0.8 + w * 0.2, y: Math.random() * h * 0.4, vx: -7 - Math.random() * 3, vy: 3 + Math.random() * 2, life: 0 };
      }
      if (shoot) {
        shoot.x += shoot.vx;
        shoot.y += shoot.vy;
        shoot.life += 1;
        const a = Math.max(0, 1 - shoot.life / 60);
        const g = ctx.createLinearGradient(shoot.x, shoot.y, shoot.x - shoot.vx * 9, shoot.y - shoot.vy * 9);
        g.addColorStop(0, `rgba(232,236,255,${a})`);
        g.addColorStop(1, 'rgba(232,236,255,0)');
        ctx.strokeStyle = g;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(shoot.x, shoot.y);
        ctx.lineTo(shoot.x - shoot.vx * 9, shoot.y - shoot.vy * 9);
        ctx.stroke();
        if (shoot.life > 60) {
          shoot = null;
          nextShoot = t + 9000 + Math.random() * 12000;
        }
      }
    }
  }

  let raf;
  function loop(t) {
    draw(t);
    raf = requestAnimationFrame(loop);
  }

  resize();
  window.addEventListener('resize', resize);
  nextShoot = 6000;

  const sc = document.getElementById('viewer');
  (sc || window).addEventListener('scroll', () => { scrollY = sc ? sc.scrollTop : window.scrollY; }, { passive: true });

  if (reduce) {
    draw(0);
    window.addEventListener('resize', () => draw(0));
  } else {
    raf = requestAnimationFrame(loop);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) cancelAnimationFrame(raf);
      else raf = requestAnimationFrame(loop);
    });
  }
})();
