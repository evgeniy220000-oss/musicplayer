import React, { useMemo } from 'react';

export function WaveLogo({ className = 'w-8 h-8' }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className}>
      <path
        d="M6 10C6 7.79086 7.79086 6 10 6H26C28.2091 6 30 7.79086 30 10V22C30 27.5228 25.5228 32 20 32H16C10.4772 32 6 27.5228 6 22V10Z"
        fill="white"
      />
      <path
        d="M6 14.5C11 11.5 16 17.5 22 14.5C25.5 12.75 28 13.5 30 15"
        stroke="black"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M6 20.5C11 17.5 16 23.5 22 20.5C25.5 18.75 28 19.5 30 21"
        stroke="black"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function HalftoneWave({ isPlaying }) {
  // Generate a 26x18 grid of dots shaped like a soft organic cloud/wave
  const dots = useMemo(() => {
    const cols = 30;
    const rows = 20;
    const result = [];

    // 3 overlapping organic blobs
    const blobs = [
      { cx: 10, cy: 11, rx: 6.5, ry: 5.5 },
      { cx: 17, cy: 8.5, rx: 7.5, ry: 7.5 },
      { cx: 24, cy: 11.5, rx: 4.5, ry: 4.5 },
    ];

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        let maxVal = 0;
        for (const b of blobs) {
          const dx = (c - b.cx) / b.rx;
          const dy = (r - b.cy) / b.ry;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const val = Math.max(0, 1 - dist);
          if (val > maxVal) maxVal = val;
        }
        if (maxVal > 0.08) {
          result.push({
            x: c * 10 + 5,
            y: r * 10 + 5,
            r: Math.min(4.2, maxVal * 4.6),
            opacity: Math.min(0.95, maxVal * 1.15),
          });
        }
      }
    }
    return result;
  }, []);

  return (
    <div className={`relative w-full flex justify-center items-center py-2 transition-transform duration-700 ${isPlaying ? 'animate-pulse-slow' : ''}`}>
      <svg
        viewBox="0 0 300 200"
        className="w-72 h-48 sm:w-80 sm:h-52 select-none pointer-events-none"
        aria-hidden="true"
      >
        {dots.map((d, i) => (
          <circle
            key={i}
            cx={d.x}
            cy={d.y}
            r={d.r}
            fill="white"
            fillOpacity={d.opacity}
          />
        ))}
      </svg>
    </div>
  );
}
