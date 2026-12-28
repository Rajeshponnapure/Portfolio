import { useEffect, useRef } from 'react';
import { useTheme } from '../lib/useTheme';

/**
 * React Bits-inspired interactive DotGrid + soft ambient architectural light washes.
 * Uses pure refs + canvas (zero React state updates in rAF) and pauses when hidden
 * or when prefers-reduced-motion is enabled.
 */
export function AmbientBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();
  const themeRef = useRef(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let needsDraw = true;

    const pointer = { x: -9999, y: -9999, targetX: -9999, targetY: -9999, active: false };
    const spacing = 34;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      needsDraw = true;
    };

    const drawGrid = () => {
      ctx.clearRect(0, 0, width, height);
      const isDark = themeRef.current === 'dark';
      const baseColor = isDark ? 'rgba(148, 163, 184, 0.16)' : 'rgba(15, 20, 29, 0.11)';
      const radiusLimit = 165;

      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;

      for (let r = 0; r < rows; r += 1) {
        const y = r * spacing + 12;
        for (let c = 0; c < cols; c += 1) {
          const x = c * spacing + 12;
          let radius = 1.1;
          let dx = 0;
          let dy = 0;
          let accentStrength = 0;

          if (!reducedMotion && isFinePointer && pointer.active) {
            const diffX = x - pointer.x;
            const diffY = y - pointer.y;
            const dist = Math.hypot(diffX, diffY);
            if (dist < radiusLimit) {
              const force = 1 - dist / radiusLimit;
              const eased = force * force;
              accentStrength = eased;
              radius = 1.1 + eased * 1.45;
              const push = eased * 5.5;
              dx = (diffX / Math.max(dist, 1)) * push;
              dy = (diffY / Math.max(dist, 1)) * push;
            }
          }

          ctx.beginPath();
          ctx.arc(x + dx, y + dy, radius, 0, Math.PI * 2);
          if (accentStrength > 0.04) {
            const alpha = isDark
              ? 0.22 + accentStrength * 0.65
              : 0.16 + accentStrength * 0.62;
            ctx.fillStyle = isDark
              ? `rgba(96, 165, 250, ${alpha.toFixed(3)})`
              : `rgba(29, 78, 216, ${alpha.toFixed(3)})`;
          } else {
            ctx.fillStyle = baseColor;
          }
          ctx.fill();
        }
      }
    };

    const tick = () => {
      if (document.hidden) {
        rafId = window.requestAnimationFrame(tick);
        return;
      }

      if (pointer.active) {
        pointer.x += (pointer.targetX - pointer.x) * 0.16;
        pointer.y += (pointer.targetY - pointer.y) * 0.16;
        if (
          Math.abs(pointer.targetX - pointer.x) > 0.25 ||
          Math.abs(pointer.targetY - pointer.y) > 0.25
        ) {
          needsDraw = true;
        }
      }

      if (needsDraw) {
        drawGrid();
        needsDraw = false;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const onPointerMove = (e: PointerEvent) => {
      pointer.targetX = e.clientX;
      pointer.targetY = e.clientY;
      if (!pointer.active) {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
        pointer.active = true;
      }
      needsDraw = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
      pointer.targetX = -9999;
      pointer.targetY = -9999;
      needsDraw = true;
    };

    resize();
    drawGrid();

    window.addEventListener('resize', resize);
    if (!reducedMotion && isFinePointer) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      document.addEventListener('pointerleave', onPointerLeave);
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [theme]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Subtle architectural ambient gradient washes (Aurora-inspired, light & dark calibrated) */}
      <div className="ambient-wash ambient-wash-top" />
      <div className="ambient-wash ambient-wash-bottom" />
      {/* Interactive cursor-reactive dot field */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-85" />
    </div>
  );
}
