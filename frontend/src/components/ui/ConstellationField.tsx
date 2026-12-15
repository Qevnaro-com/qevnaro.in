import React, { useEffect, useRef } from 'react';

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
}

/**
 * Lightweight 2D Canvas constellation drift inspired by ThreeUI's `constellation-field`.
 * Strictly pauses when off-screen or hidden, uses ~32 nodes on desktop, and draws a single
 * static frame for reduced-motion users.
 */
export const ConstellationField: React.FC<{ className?: string }> = ({ className = '' }) => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let w = 0;
    let h = 0;
    let nodes: Node[] = [];

    const seed = () => {
      const count = w < 768 ? 18 : 32;
      nodes = Array.from({ length: count }, (_, i) => {
        const a = (i * 2.39996) % (Math.PI * 2);
        const spd = 0.14 + (i % 4) * 0.04;
        return {
          x: ((i * 73) % 97) / 97 * w,
          y: ((i * 41) % 89) / 89 * h,
          vx: Math.cos(a) * spd,
          vy: Math.sin(a) * spd,
          r: 1.1 + (i % 3) * 0.55,
        };
      });
    };

    const draw = (step: boolean) => {
      ctx.clearRect(0, 0, w, h);
      const maxDist = w < 768 ? 110 : 155;

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (step) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > w) n.vx *= -1;
          if (n.y < 0 || n.y > h) n.vy *= -1;
        }
        ctx.fillStyle = 'rgba(127, 168, 255, 0.45)';
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < maxDist * maxDist) {
            const alpha = (1 - Math.sqrt(distSq) / maxDist) * 0.16;
            ctx.strokeStyle = `rgba(127, 168, 255, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.85;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.stroke();
          }
        }
      }
    };

    const resize = () => {
      w = Math.max(1, canvas.clientWidth);
      h = Math.max(1, canvas.clientHeight);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
      draw(false);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    let visible = false;
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible || document.hidden) return;
      draw(true);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        cancelAnimationFrame(raf);
        if (visible && !reduce) raf = requestAnimationFrame(tick);
      },
      { rootMargin: '120px' },
    );
    io.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
};

export default ConstellationField;
