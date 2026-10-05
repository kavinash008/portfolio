import React, { useEffect, useState, useRef } from 'react';

export const CustomLiquidCursor: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);
  const dotRef = useRef<HTMLDivElement>(null);
  const posRef = useRef({ x: -100, y: -100, targetX: -100, targetY: -100 });

  useEffect(() => {
    // Disable on mobile/touch screens
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const onMouseMove = (e: MouseEvent) => {
      setVisible(true);
      posRef.current.targetX = e.clientX;
      posRef.current.targetY = e.clientY;

      // Check if hovering over clickable element
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'BUTTON' ||
          target.tagName === 'A' ||
          target.closest('button') ||
          target.closest('a') ||
          target.getAttribute('role') === 'button')
      ) {
        setIsInteracting(true);
      } else {
        setIsInteracting(false);
      }
    };

    const onMouseLeave = () => setVisible(false);
    const onMouseEnter = () => setVisible(true);
    const onMouseDown = () => setIsInteracting(true);
    const onMouseUp = () => setIsInteracting(false);

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);

    // Smooth render loop
    let animId: number;
    const animate = () => {
      const p = posRef.current;
      p.x += (p.targetX - p.x) * 0.22;
      p.y += (p.targetY - p.y) * 0.22;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) translate(-50%, -50%) scale(${
          isInteracting ? 1.6 : 1.0
        })`;
      }
      animId = requestAnimationFrame(animate);
    };
    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
    };
  }, [isInteracting]);

  if (!visible) return null;

  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      className="fixed top-0 left-0 pointer-events-none z-[100] will-change-transform transition-transform duration-75 ease-out"
      style={{
        width: '6px',
        height: '6px',
        borderRadius: '50%',
        backgroundColor: 'rgba(240, 243, 250, 0.85)',
        border: '1px solid rgba(255, 255, 255, 0.4)',
      }}
    />
  );
};
