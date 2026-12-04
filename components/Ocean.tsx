import type { CSSProperties } from "react";

// Animated layered waves. `fills` go from back layer to front layer.
export function Waves({ id, fills, className = "" }: { id: string; fills: string[]; className?: string }) {
  return (
    <svg className={`waves ${className}`} viewBox="0 24 150 28" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <path id={id} d="M-160 44c30 0 58-18 88-18s58 18 88 18 58-18 88-18 58 18 88 18v44h-352z" />
      </defs>
      <g className="wave-layers">
        {fills.map((f, i) => (
          <use key={f + i} href={`#${id}`} x="48" y={i * 2.4} fill={f} />
        ))}
      </g>
    </svg>
  );
}

// Soft bubbles rising in the background. Positions are fixed so server and browser match.
export function Bubbles({ count = 18 }: { count?: number }) {
  return (
    <div className="rising" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          style={
            {
              "--x": `${(i * 37) % 100}%`,
              "--s": `${6 + ((i * 13) % 22)}px`,
              "--t": `${14 + ((i * 7) % 16)}s`,
              "--delay": `${-((i * 3.1) % 20)}s`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
