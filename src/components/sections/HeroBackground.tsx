import { useEffect, useRef } from 'react';

const IS_MOBILE = typeof window !== 'undefined' && window.innerWidth < 768;
const PARTICLE_COUNT = IS_MOBILE ? 60 : 160;
const CONNECTION_DISTANCE = IS_MOBILE ? 120 : 180;
const MOUSE_RADIUS = 250;

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
}

export function HeroBackground(): React.ReactElement {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let mouseX = -1000;
    let mouseY = -1000;

    const resize = (): void => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };

    resize();

    const particles: Particle[] = Array.from({ length: PARTICLE_COUNT }, () => ({
      x: Math.random() * canvas.offsetWidth,
      y: Math.random() * canvas.offsetHeight,
      vx: (Math.random() - 0.5) * 0.6,
      vy: (Math.random() - 0.5) * 0.6,
      size: Math.random() * 0.4 + 0.2,
      opacity: Math.random() * 0.6 + 0.3,
    }));

    const updatePointer = (x: number, y: number): void => {
      const rect = canvas.getBoundingClientRect();
      mouseX = x - rect.left;
      mouseY = y - rect.top;
    };

    const handleMouseMove = (e: MouseEvent): void => updatePointer(e.clientX, e.clientY);
    const handleMouseLeave = (): void => { mouseX = -1000; mouseY = -1000; };

    const handleTouchMove = (e: TouchEvent): void => {
      const touch = e.touches[0];
      updatePointer(touch.clientX, touch.clientY);
    };
    const handleTouchEnd = (): void => { mouseX = -1000; mouseY = -1000; };

    const draw = (): void => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;

      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h;
        if (p.y > h) p.y = 0;

        const dxMouse = mouseX - p.x;
        const dyMouse = mouseY - p.y;
        const distMouse = Math.sqrt(dxMouse * dxMouse + dyMouse * dyMouse);

        if (distMouse < MOUSE_RADIUS) {
          const force = (MOUSE_RADIUS - distMouse) / MOUSE_RADIUS;
          p.vx += (dxMouse / distMouse) * force * 0.04;
          p.vy += (dyMouse / distMouse) * force * 0.04;
        }

        p.vx *= 0.99;
        p.vy *= 0.99;

        const glow = distMouse < MOUSE_RADIUS ? Math.min(p.opacity + 0.5, 1) : p.opacity;
        const glowSize = distMouse < MOUSE_RADIUS ? p.size * 1.5 : p.size;

        if (glow > 0.5) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, glowSize * 3, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(6, 182, 212, ${glow * 0.15})`;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, glowSize, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(6, 182, 212, ${glow})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < CONNECTION_DISTANCE) {
            const lineOpacity = (1 - dist / CONNECTION_DISTANCE) * 0.35;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(6, 182, 212, ${lineOpacity})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      animationId = requestAnimationFrame(draw);
    };

    window.addEventListener('resize', resize);
    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);
    canvas.addEventListener('touchmove', handleTouchMove, { passive: true });
    canvas.addEventListener('touchend', handleTouchEnd);
    draw();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      canvas.removeEventListener('touchmove', handleTouchMove);
      canvas.removeEventListener('touchend', handleTouchEnd);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-auto"
      style={{ zIndex: 0 }}
    />
  );
}
