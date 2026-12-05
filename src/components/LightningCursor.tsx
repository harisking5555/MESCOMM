import React, { useEffect, useRef } from 'react';

/**
 * Subtle ambient lighting spotlight that smoothly tracks the pointer on desktop.
 */
export function LightningCursor() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isTouch || prefersReduced) return;

    const el = glowRef.current;
    if (!el) return;

    let targetX = -400;
    let targetY = -400;
    let currentX = -400;
    let currentY = -400;
    let visible = false;
    let rafId = 0;

    const handleMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) {
        visible = true;
        el.style.opacity = '1';
      }
    };

    const handleLeave = () => {
      visible = false;
      el.style.opacity = '0';
    };

    const loop = () => {
      currentX += (targetX - currentX) * 0.18;
      currentY += (targetY - currentY) * 0.18;
      el.style.transform = `translate3d(${currentX - 180}px, ${currentY - 180}px, 0)`;
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      style={{
        opacity: 0,
        width: '360px',
        height: '360px',
        background:
          'radial-gradient(circle, rgba(22,128,78,0.13) 0%, rgba(11,79,48,0.06) 38%, rgba(11,79,48,0) 70%)',
      }}
      className="fixed top-0 left-0 rounded-full pointer-events-none z-30 transition-opacity duration-300"
    />
  );
}
