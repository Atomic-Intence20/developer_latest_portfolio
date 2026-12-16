/* Magical cursor: soft glowing halo, stardust sparkle trail, and click burst. */
(function () {
  'use strict';

  const finePointer = window.matchMedia('(pointer: fine)').matches;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!finePointer || reducedMotion) return;

  const canvas = document.createElement('canvas');
  canvas.id = 'magicCursor';
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.cssText =
    'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9999;';
  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let rafId = 0;

  const mouse = { x: -999, y: -999, active: false };
  const halo = { x: -999, y: -999 };
  const particles = [];
  const colors = ['#4ade80', '#22c55e', '#fde047', '#fef08a', '#38bdf8'];

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
  };

  const spawn = (x, y, count, burst) => {
    for (let i = 0; i < count; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const speed = burst ? 1.4 + Math.random() * 3.4 : 0.35 + Math.random() * 1.1;
      particles.push({
        x: x + (Math.random() - 0.5) * (burst ? 8 : 6),
        y: y + (Math.random() - 0.5) * (burst ? 8 : 6),
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (burst ? 0.4 : 0.55),
        size: burst ? 3 + Math.random() * 4.5 : 2 + Math.random() * 3.5,
        life: 1,
        decay: burst ? 0.022 + Math.random() * 0.018 : 0.028 + Math.random() * 0.022,
        rot: Math.random() * Math.PI,
        vRot: (Math.random() - 0.5) * 0.14,
        star: Math.random() > 0.35,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }
    if (!rafId) rafId = requestAnimationFrame(tick);
  };

  const drawStar = (x, y, r, rot) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.beginPath();
    for (let i = 0; i < 4; i += 1) {
      const a = (i * Math.PI) / 2;
      ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      ctx.lineTo(Math.cos(a + Math.PI / 4) * (r * 0.34), Math.sin(a + Math.PI / 4) * (r * 0.34));
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  };

  const tick = () => {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    if (mouse.active) {
      halo.x += (mouse.x - halo.x) * 0.22;
      halo.y += (mouse.y - halo.y) * 0.22;
      const g = ctx.createRadialGradient(halo.x, halo.y, 0, halo.x, halo.y, 44);
      g.addColorStop(0, 'rgba(74, 222, 128, 0.22)');
      g.addColorStop(0.5, 'rgba(253, 224, 71, 0.08)');
      g.addColorStop(1, 'rgba(74, 222, 128, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(halo.x, halo.y, 44, 0, Math.PI * 2);
      ctx.fill();
    }

    for (let i = particles.length - 1; i >= 0; i -= 1) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.025;
      p.rot += p.vRot;
      p.life -= p.decay;

      if (p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }

      ctx.globalAlpha = Math.max(0, p.life);
      ctx.fillStyle = p.color;
      if (p.star) {
        drawStar(p.x, p.y, p.size * p.life, p.rot);
      } else {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 0.55 * p.life, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;

    if (particles.length > 0 || (mouse.active && (Math.abs(mouse.x - halo.x) > 0.5 || Math.abs(mouse.y - halo.y) > 0.5))) {
      rafId = requestAnimationFrame(tick);
    } else {
      rafId = 0;
    }
  };

  let lastX = 0;
  let lastY = 0;

  window.addEventListener('pointermove', (e) => {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    if (!mouse.active) {
      halo.x = e.clientX;
      halo.y = e.clientY;
    }
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    mouse.active = true;

    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    if (dx * dx + dy * dy > 36) {
      lastX = e.clientX;
      lastY = e.clientY;
      spawn(e.clientX, e.clientY, 2, false);
    } else if (!rafId) {
      rafId = requestAnimationFrame(tick);
    }
  }, { passive: true });

  window.addEventListener('pointerdown', (e) => {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    spawn(e.clientX, e.clientY, 14, true);
  }, { passive: true });

  window.addEventListener('pointerleave', () => {
    mouse.active = false;
  });

  window.addEventListener('resize', resize);
  resize();
})();
