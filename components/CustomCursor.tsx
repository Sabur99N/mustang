
import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

export const CustomCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;
    if (isTouch) return;

    const onMove = (e: MouseEvent) => {
      if (!visible) setVisible(true);
      gsap.to(cursorRef.current, { x: e.clientX, y: e.clientY, duration: 0.08, ease: 'power2.out' });
      gsap.to(followerRef.current, { x: e.clientX, y: e.clientY, duration: 0.28, ease: 'power2.out' });
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener('mousemove', onMove);
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
    };
  }, [visible]);

  return (
    <>
      <div
        ref={cursorRef}
        className="custom-cursor fixed top-0 left-0 w-1.5 h-1.5 bg-[#DA0C05] rounded-full z-[9999] pointer-events-none -translate-x-1/2 -translate-y-1/2 transition-opacity duration-200"
        style={{ opacity: visible ? 1 : 0 }}
      />
      <div
        ref={followerRef}
        className="custom-cursor fixed top-0 left-0 w-9 h-9 border border-[#DA0C05]/55 rounded-full z-[9998] pointer-events-none -translate-x-1/2 -translate-y-1/2 transition-opacity duration-200"
        style={{ opacity: visible ? 0.55 : 0 }}
      />
    </>
  );
};
