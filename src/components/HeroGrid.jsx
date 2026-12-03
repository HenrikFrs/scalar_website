import React, { useEffect, useRef, useState } from "react";

// Hero background modelled on primora.xyz: a grid of square cells whose lines
// stop just short of each intersection, a 2px dot in every gap that slowly
// swaps between two colours, and a radial fade that clears the middle for
// the headline. It is drawn at real pixel size so the cells keep their size however
// tall the hero is.
const PITCH = 88; // Default cell size in px (the reference uses 71)
// On phones the cells are sized to the width, so exactly five columns of
// dots fit, centred, with half a cell of margin on each side
const NARROW_COLUMNS = 5;
const NARROW_WIDTH = 640; // Below this grid width, NARROW_COLUMNS applies
const GAP_RATIO = 0.09375; // Space between a line end and the intersection, scaled with the cell like the reference (6.656 / 71)
const LINE = "var(--guide)"; // Grid line colour follows the theme
const DOT_A = "#2563EB"; // Brand blue
const DOT_B = "#F96D57"; // Coral
// Dot size as a share of the cell, as on the LinkedIn banners (4px at an
// 84px cell). Smaller dots all but vanish on a white background
const DOT_RATIO = 4 / 84;

// Stable pseudo-random numbers, so dot timings don't change between renders
const rand = (n) => {
  const x = Math.sin(n * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};

const HeroGrid = ({ className = "", pitch: pitchProp, dotSize: dotProp, style }) => {
  const ref = useRef(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  // An explicit pitch wins; otherwise the cell size follows the grid width
  const pitch =
    pitchProp ??
    (size.w && size.w < NARROW_WIDTH
      ? Math.round(size.w / NARROW_COLUMNS) // Whole pixels keep the lines crisp
      : PITCH);
  const dotSize = dotProp ?? Math.max(2, Math.round(pitch * DOT_RATIO));
  const GAP = pitch * GAP_RATIO;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize({ w: Math.round(width), h: Math.round(height) });
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const { w, h } = size;
  let lines = "";
  const dots = [];

  if (w && h) {
    // One intersection sits exactly in the middle, like the reference
    const cx = w / 2;
    const cy = h / 2;
    const x0 = cx - Math.ceil(cx / pitch + 1) * pitch;
    const y0 = cy - Math.ceil(cy / pitch + 1) * pitch;
    const len = pitch - GAP * 2;

    let i = 0;
    for (let x = x0; x <= w + pitch; x += pitch) {
      for (let y = y0; y <= h + pitch; y += pitch) {
        lines += `M${x} ${y + GAP}v${len}M${x + GAP} ${y}h${len}`;
        if (x > 0 && x < w && y > 0 && y < h) {
          dots.push({
            x,
            y,
            alt: i % 2 === 1,
            duration: (2.5 + rand(i + 1) * 3).toFixed(1),
            delay: (-rand(i + 101) * 3.5).toFixed(1),
          });
          i++;
        }
      }
    }
  }

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`hero-grid absolute inset-0 pointer-events-none ${className}`}
      style={style}
    >
      {w > 0 && (
        <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} fill="none">
          <path d={lines} stroke={LINE} strokeWidth="0.8" />
          {dots.map((d) => (
            <rect
              key={`${d.x}-${d.y}`}
              className={d.alt ? "hero-dot-b" : "hero-dot-a"}
              x={d.x - dotSize / 2}
              y={d.y - dotSize / 2}
              width={dotSize}
              height={dotSize}
              fill={d.alt ? DOT_B : DOT_A}
              style={{
                animationDuration: `${d.duration}s`,
                animationDelay: `${d.delay}s`,
              }}
            />
          ))}
        </svg>
      )}
    </div>
  );
};

export default HeroGrid;
