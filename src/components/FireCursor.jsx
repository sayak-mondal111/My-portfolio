import { useEffect, useRef } from 'react';

export function FireCursor() {
  const canvasRef = useRef(null);

  useEffect(() => {
    // Only enable on fine pointer (desktop) devices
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

    const particles = [];
    const mouse = { x: -100, y: -100, active: false };

    const spawnParticles = (x, y, count = 3) => {
      for (let i = 0; i < count; i++) {
        particles.push({
          x: x + (Math.random() - 0.5) * 6,
          y: y + (Math.random() - 0.5) * 6,
          vx: (Math.random() - 0.5) * 1.1,
          vy: -(Math.random() * 1.8 + 0.8), // Rise upward like flame
          size: Math.random() * 6 + 4,
          life: 1,
          decay: Math.random() * 0.03 + 0.028,
        });
      }
      // Cap particle count for smooth 60fps performance
      if (particles.length > 90) {
        particles.splice(0, particles.length - 90);
      }
    };

    const onMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
      spawnParticles(mouse.x, mouse.y, 3);
    };

    const onMouseLeave = () => {
      mouse.active = false;
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mouseleave', onMouseLeave);

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'lighter';

      // Subtle idle flame flicker at cursor position
      if (mouse.active && Math.random() > 0.35) {
        spawnParticles(mouse.x, mouse.y, 1);
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= p.decay;
        p.size *= 0.96;

        if (p.life <= 0 || p.size <= 0.4) {
          particles.splice(i, 1);
          continue;
        }

        // Color transition: bright yellow-white -> orange -> deep red
        let color;
        if (p.life > 0.65) {
          color = `rgba(254, 240, 138, ${p.life * 0.85})`;
        } else if (p.life > 0.35) {
          color = `rgba(249, 115, 22, ${p.life * 0.75})`;
        } else {
          color = `rgba(239, 68, 68, ${p.life * 0.65})`;
        }

        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 1.6);
        gradient.addColorStop(0, color);
        gradient.addColorStop(1, 'rgba(239, 68, 68, 0)');

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 1.6, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();
      }

      ctx.globalCompositeOperation = 'source-over';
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
