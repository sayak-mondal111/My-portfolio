import { useEffect, useRef } from 'react';

export function AuroraCursor() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const mouse = { x: -100, y: -100, active: false };
    const ring = { x: -100, y: -100, radius: 14, targetRadius: 14 };
    const particles = [];
    const colors = ['rgba(99, 102, 241,', 'rgba(6, 182, 212,', 'rgba(167, 139, 250,'];

    const onMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;

      // Check if hovering interactive element
      const target = e.target;
      const isInteractive = target && target.closest('a, button, input, textarea, [role="button"]');
      ring.targetRadius = isInteractive ? 22 : 14;

      if (Math.random() > 0.3) {
        particles.push({
          x: mouse.x + (Math.random() - 0.5) * 4,
          y: mouse.y + (Math.random() - 0.5) * 4,
          vx: (Math.random() - 0.5) * 0.6,
          vy: (Math.random() - 0.5) * 0.6,
          size: Math.random() * 2.2 + 1,
          life: 1,
          decay: Math.random() * 0.03 + 0.025,
          color: colors[Math.floor(Math.random() * colors.length)],
        });
      }
      if (particles.length > 45) {
        particles.splice(0, particles.length - 45);
      }
    };

    const onMouseLeave = () => {
      mouse.active = false;
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mouseleave', onMouseLeave);

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      if (mouse.active) {
        // Smooth lerp for outer ring
        ring.x += (mouse.x - ring.x) * 0.16;
        ring.y += (mouse.y - ring.y) * 0.16;
        ring.radius += (ring.targetRadius - ring.radius) * 0.18;

        // Outer glowing ring
        ctx.beginPath();
        ctx.arc(ring.x, ring.y, ring.radius, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(6, 182, 212, 0.45)';
        ctx.lineWidth = 1.25;
        ctx.stroke();

        // Inner crisp dot
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = '#A78BFA';
        ctx.fill();
      }

      // Indigo/Cyan stardust trail
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= p.decay;

        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color} ${p.life * 0.65})`;
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 hidden md:block"
    />
  );
}
