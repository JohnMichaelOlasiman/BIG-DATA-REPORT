/* ============================================================
   Data Stream Overlay
   CSS-animated binary rain, floating code fragments, scanline.
   All purely decorative, pointer-events: none.
   ============================================================ */
import { useMemo } from 'react';

function RainColumn({ chars, left, duration, delay, opacity }) {
  return (
    <div
      className="absolute top-0 font-mono text-[10px] leading-[14px] whitespace-pre select-none"
      style={{
        left,
        opacity,
        color: '#00f0ff',
        animation: `dataRain ${duration}s linear ${delay}s infinite`,
        willChange: 'transform',
      }}
    >
      {chars}
    </div>
  );
}

function DataFragment({ text, left, top, duration, delay, color }) {
  return (
    <div
      className="absolute font-mono text-[9px] select-none"
      style={{
        left,
        top,
        color,
        opacity: 0.05,
        animation: `floatFragment ${duration}s ease-in-out ${delay}s infinite`,
        willChange: 'transform, opacity',
      }}
    >
      {text}
    </div>
  );
}

export default function DataStreamOverlay() {
  const columns = useMemo(
    () =>
      Array.from({ length: 10 }, (_, i) => ({
        chars: Array.from({ length: 40 }, () =>
          Math.random() > 0.5 ? '1' : '0'
        ).join('\n'),
        left: `${(i / 10) * 100 + Math.random() * 4}%`,
        duration: 14 + Math.random() * 16,
        delay: Math.random() * 8,
        opacity: 0.012 + Math.random() * 0.02,
      })),
    []
  );

  const fragments = useMemo(() => {
    const texts = [
      '{ }', '[ ]', '0xFF', '<<', '>>', '||', '&&', '===',
      '=>', '...', 'null', '42', 'async', 'data[]', 'fn()',
      '01011', '10110', 'query', 'node', 'stream',
    ];
    return Array.from({ length: 14 }, (_, i) => ({
      text: texts[i % texts.length],
      left: `${5 + Math.random() * 85}%`,
      top: `${5 + Math.random() * 85}%`,
      duration: 18 + Math.random() * 25,
      delay: Math.random() * 10,
      color: ['#00f0ff', '#ff00ff', '#ffd700', '#00ff88'][i % 4],
    }));
  }, []);

  return (
    <div className="fixed inset-0 z-[1] pointer-events-none overflow-hidden">
      {/* Binary rain columns */}
      {columns.map((col, i) => (
        <RainColumn key={`r-${i}`} {...col} />
      ))}

      {/* Floating code fragments */}
      {fragments.map((frag, i) => (
        <DataFragment key={`f-${i}`} {...frag} />
      ))}

      {/* Scanline grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(transparent 50%, rgba(0,0,0,0.015) 50%)',
          backgroundSize: '100% 4px',
        }}
      />

      {/* Horizontal scan beam */}
      <div
        className="absolute left-0 right-0 h-px"
        style={{
          background:
            'linear-gradient(90deg, transparent 5%, rgba(0,240,255,0.06) 30%, rgba(0,240,255,0.08) 50%, rgba(0,240,255,0.06) 70%, transparent 95%)',
          animation: 'scanBeam 8s linear infinite',
          willChange: 'transform',
        }}
      />

      {/* Slow horizontal data flow lines */}
      {[20, 45, 70, 88].map((top, i) => (
        <div
          key={`h-${i}`}
          className="absolute h-px"
          style={{
            top: `${top}%`,
            left: 0,
            right: 0,
            background: `linear-gradient(90deg, transparent, ${
              ['#00f0ff', '#ff00ff', '#ffd700', '#00ff88'][i]
            }08, transparent)`,
            animation: `horizontalFlow ${10 + i * 3}s ease-in-out infinite`,
            animationDelay: `${i * 2}s`,
            willChange: 'opacity',
          }}
        />
      ))}
    </div>
  );
}
