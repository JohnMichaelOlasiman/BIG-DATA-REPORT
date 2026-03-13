/* ============================================================
   Cursor Effect — Magnetic Glow
   Smooth-following ambient glow + bright cursor dot.
   Uses refs + rAF for 60fps performance (no React re-renders).
   ============================================================ */
import { useEffect, useRef } from 'react';

export default function CursorEffect() {
  const glowRef = useRef(null);
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const mouseRef = useRef({ x: -200, y: -200 });
  const smoothRef = useRef({ x: -200, y: -200 });
  const rafRef = useRef(null);

  useEffect(() => {
    const handleMove = (e) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  /* Smooth animation loop — no React state, purely ref-driven */
  useEffect(() => {
    const loop = () => {
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;
      // Smooth follow with easing
      smoothRef.current.x += (mx - smoothRef.current.x) * 0.08;
      smoothRef.current.y += (my - smoothRef.current.y) * 0.08;

      const sx = smoothRef.current.x;
      const sy = smoothRef.current.y;

      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${sx - 160}px, ${sy - 160}px, 0)`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mx - 5}px, ${my - 5}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${sx - 20}px, ${sy - 20}px, 0)`;
      }

      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  return (
    <div className="fixed inset-0 z-[2] pointer-events-none hidden md:block">
      {/* Large ambient glow */}
      <div
        ref={glowRef}
        className="absolute w-80 h-80 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(0,240,255,0.035) 0%, rgba(255,0,255,0.015) 40%, transparent 70%)',
          willChange: 'transform',
        }}
      />

      {/* Mid follow ring */}
      <div
        ref={ringRef}
        className="absolute w-10 h-10 rounded-full"
        style={{
          border: '1px solid rgba(0,240,255,0.08)',
          willChange: 'transform',
          transition: 'width 0.3s, height 0.3s',
        }}
      />

      {/* Bright cursor dot */}
      <div
        ref={dotRef}
        className="absolute w-2.5 h-2.5 rounded-full"
        style={{
          background: 'rgba(0,240,255,0.35)',
          boxShadow:
            '0 0 6px rgba(0,240,255,0.5), 0 0 15px rgba(0,240,255,0.2), 0 0 30px rgba(0,240,255,0.08)',
          willChange: 'transform',
        }}
      />
    </div>
  );
}
