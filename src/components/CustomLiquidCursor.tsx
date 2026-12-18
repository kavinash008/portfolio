import React, { useEffect, useRef } from 'react';

/**
 * Lightweight Micro Cursor for Desktop Fine Pointers.
 * Automatically disabled on touchscreens and when prefers-reduced-motion is set.
 * Pauses requestAnimationFrame when pointer settles.
 */
export const CustomLiquidCursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const dot = dotRef.current;
    if (!dot) return;

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let isHoveringInteractive = false;
    let isHidden = true;
    let rafId: number | null = null;

    const renderLoop = () => {
      rafId = null;
      const dx = targetX - currentX;
      const dy = targetY - currentY;

      currentX += dx * 0.32;
      currentY += dy * 0.32;

      const scale = isHoveringInteractive ? 1.65 : 1.0;
      dot.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%) scale(${scale})`;

      // Stop rAF once settled within 0.2px
      if (Math.abs(dx) > 0.2 || Math.abs(dy) > 0.2) {
        rafId = requestAnimationFrame(renderLoop);
      }
    };

    const startLoop = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(renderLoop);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      targetX = e.clientX;
      targetY = e.clientY;
      if (isHidden) {
        isHidden = false;
        currentX = targetX;
        currentY = targetY;
        dot.style.opacity = '1';
      }

      const target = e.target as HTMLElement | null;
      if (target) {
        isHoveringInteractive =
          target.tagName === 'A' ||
          target.tagName === 'BUTTON' ||
          target.closest('a') !== null ||
          target.closest('button') !== null;
      }

      startLoop();
    };

    const onPointerLeave = () => {
      isHidden = true;
      dot.style.opacity = '0';
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      className="fixed top-0 left-0 pointer-events-none z-[100] w-2.5 h-2.5 rounded-full border border-[var(--fg)] bg-[var(--accent)]/40 opacity-0 transition-opacity duration-200 hidden md:block"
      style={{ willChange: 'transform' }}
    />
  );
};
