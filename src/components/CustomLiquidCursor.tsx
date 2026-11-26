import React, { useEffect, useRef } from 'react';

/**
 * Lightweight Micro Cursor for Precision Desktop Pointers.
 * Completely disabled on touchscreens and mobile viewports.
 * Uses direct DOM manipulation to prevent React re-renders.
 */
export const CustomLiquidCursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Only run on fine pointer devices (desktop mouse, trackpad)
    if (typeof window === 'undefined') return;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) return;

    const dot = dotRef.current;
    if (!dot) return;

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let isHoveringInteractive = false;
    let isHidden = true;
    let rafId: number | null = null;

    const onPointerMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (isHidden) {
        isHidden = false;
        dot.style.opacity = '1';
      }

      // Check if hovering over links/buttons without deep tree traversal
      const target = e.target as HTMLElement | null;
      if (target) {
        const interactive =
          target.tagName === 'A' ||
          target.tagName === 'BUTTON' ||
          target.onclick !== null ||
          target.closest('a') !== null ||
          target.closest('button') !== null;
        isHoveringInteractive = interactive;
      }
    };

    const onPointerLeave = () => {
      isHidden = true;
      dot.style.opacity = '0';
    };

    const renderLoop = () => {
      // Smooth lerp
      currentX += (targetX - currentX) * 0.35;
      currentY += (targetY - currentY) * 0.35;

      const scale = isHoveringInteractive ? 1.75 : 1.0;
      dot.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%) scale(${scale})`;

      rafId = requestAnimationFrame(renderLoop);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave);
    rafId = requestAnimationFrame(renderLoop);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      className="fixed top-0 left-0 pointer-events-none z-[100] w-2.5 h-2.5 rounded-full border border-[#C6A15B] bg-[#123B2F]/20 opacity-0 transition-opacity duration-200 hidden md:block"
      style={{ willChange: 'transform' }}
    />
  );
};
