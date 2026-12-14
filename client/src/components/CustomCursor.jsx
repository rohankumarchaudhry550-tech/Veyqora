import React, { useEffect, useState, useRef } from 'react';

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [trailingPosition, setTrailingPosition] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [hoverLabel, setHoverLabel] = useState('');
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  const posRef = useRef({ x: -100, y: -100 });
  const trailingPosRef = useRef({ x: -100, y: -100 });
  const animFrameRef = useRef(null);

  useEffect(() => {
    // Detect touch-only devices to disable custom cursor on mobile screens
    if (window.matchMedia('(pointer: coarse)').matches) {
      setIsTouchDevice(true);
      return;
    }

    // Add class to body to hide default browser cursor smoothly
    document.body.classList.add('custom-cursor-enabled');

    const handleMouseMove = (e) => {
      posRef.current = { x: e.clientX, y: e.clientY };
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);

      // Check if hovering over interactive elements
      const target = e.target;
      const isInteractive = 
        target.closest('button') || 
        target.closest('a') || 
        target.closest('input') || 
        target.closest('textarea') || 
        target.closest('select') || 
        target.closest('.cursor-pointer') ||
        target.closest('[role="button"]') ||
        target.closest('.interactive-hover');

      const label = target.getAttribute('data-cursor-label') || target.closest('[data-cursor-label]')?.getAttribute('data-cursor-label');

      setIsHovered(!!isInteractive);
      setHoverLabel(label || '');
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);
    const handleMouseEnter = () => setIsVisible(true);
    const handleMouseLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseleave', handleMouseLeave);

    // Smooth lerp trailing animation for outer follower ring
    const animateTrailing = () => {
      const lerp = 0.18;
      trailingPosRef.current.x += (posRef.current.x - trailingPosRef.current.x) * lerp;
      trailingPosRef.current.y += (posRef.current.y - trailingPosRef.current.y) * lerp;
      setTrailingPosition({
        x: trailingPosRef.current.x,
        y: trailingPosRef.current.y,
      });

      animFrameRef.current = requestAnimationFrame(animateTrailing);
    };

    animFrameRef.current = requestAnimationFrame(animateTrailing);

    return () => {
      document.body.classList.remove('custom-cursor-enabled');
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseleave', handleMouseLeave);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [isVisible]);

  if (isTouchDevice || !isVisible) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[999999] overflow-hidden select-none">
      {/* 1. Outer Smooth Trailing Ring with Glow & Haptic Expansion */}
      <div
        className={`absolute rounded-full transition-[width,height,background-color,border-color,transform] duration-200 ease-out flex items-center justify-center -translate-x-1/2 -translate-y-1/2 ${
          isClicking
            ? 'w-7 h-7 bg-indigo-500/30 border-2 border-indigo-400 scale-90'
            : isHovered
            ? 'w-13 h-13 bg-indigo-500/15 border border-indigo-400/80 shadow-[0_0_20px_rgba(99,102,241,0.45)] backdrop-blur-[1px]'
            : 'w-9 h-9 border border-indigo-500/50 bg-indigo-500/5 shadow-[0_0_12px_rgba(99,102,241,0.25)]'
        }`}
        style={{
          left: `${trailingPosition.x}px`,
          top: `${trailingPosition.y}px`,
        }}
      >
        {hoverLabel && (
          <span className="text-[8px] font-bold tracking-wider text-indigo-600 dark:text-indigo-300 uppercase px-1 py-0.5 rounded bg-white/90 shadow-2xs">
            {hoverLabel}
          </span>
        )}
      </div>

      {/* 2. Inner Precision Dot with Real-time Zero Latency */}
      <div
        className={`absolute rounded-full -translate-x-1/2 -translate-y-1/2 transition-[transform,opacity,background-color] duration-150 ${
          isClicking
            ? 'w-3 h-3 bg-indigo-600 scale-125 shadow-sm'
            : isHovered
            ? 'w-2 h-2 bg-gradient-to-r from-indigo-500 to-cyan-400 scale-110 shadow-[0_0_8px_#6366f1]'
            : 'w-2 h-2 bg-indigo-600 shadow-[0_0_6px_rgba(79,70,229,0.8)]'
        }`}
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
        }}
      />
    </div>
  );
}
