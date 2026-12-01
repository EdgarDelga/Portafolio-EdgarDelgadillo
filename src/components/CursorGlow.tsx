import { useEffect, useRef, useState } from 'react';
import { ThemeMode } from '../data/portfolioData';

interface CursorGlowProps {
  theme: ThemeMode;
}

export function CursorGlow({ theme }: CursorGlowProps) {
  const glowRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (theme !== 'dark') {
      setVisible(false);
      return;
    }

    const mediaFine = window.matchMedia('(pointer: fine)');
    const mediaReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!mediaFine.matches || mediaReduced.matches) return;

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;
    let rafId = 0;
    let running = false;
    let isShown = false;

    const tick = () => {
      const dx = targetX - currentX;
      const dy = targetY - currentY;

      currentX += dx * 0.16;
      currentY += dy * 0.16;

      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${currentX - 340}px, ${currentY - 340}px, 0)`;
      }

      if (Math.abs(dx) > 0.4 || Math.abs(dy) > 0.4) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        running = false;
      }
    };

    const startLoop = () => {
      if (!running) {
        running = true;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!isShown) {
        isShown = true;
        currentX = targetX;
        currentY = targetY;
        if (glowRef.current) {
          glowRef.current.style.transform = `translate3d(${currentX - 340}px, ${currentY - 340}px, 0)`;
        }
        setVisible(true);
      }
      startLoop();
    };

    const onPointerLeave = () => {
      isShown = false;
      setVisible(false);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [theme]);

  if (theme !== 'dark') return null;

  return (
    <div
      className={`cursor-glow-layer ${visible ? 'is-visible' : ''}`}
      aria-hidden="true"
    >
      <div ref={glowRef} className="cursor-glow__aura" />
    </div>
  );
}
