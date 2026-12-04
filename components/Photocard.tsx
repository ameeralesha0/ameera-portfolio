"use client";

import { useRef, useState, type CSSProperties, type PointerEvent } from "react";

type Props = {
  photo: string;
  name: string;
  initials: string;
  album?: string;
  back: { label: string; value: string }[];
};

// K-pop style photocard: tilts with the cursor, has a holographic sheen, and flips on click.
export default function Photocard({ photo, name, initials, album, back }: Props) {
  const [flipped, setFlipped] = useState(false);
  const ref = useRef<HTMLButtonElement>(null);

  function onMove(e: PointerEvent) {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty("--ry", `${(px - 0.5) * 22}deg`);
    el.style.setProperty("--rx", `${(0.5 - py) * 22}deg`);
    el.style.setProperty("--mx", `${px * 100}%`);
    el.style.setProperty("--my", `${py * 100}%`);
  }
  function onLeave() {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  }

  return (
    <div className="pc-wrap">
      <button
        ref={ref}
        type="button"
        className={`pc${flipped ? " flipped" : ""}`}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        onClick={() => setFlipped((f) => !f)}
        aria-label={flipped ? "Flip photocard to the front" : "Flip photocard to see my profile"}
        style={{ "--rx": "0deg", "--ry": "0deg", "--mx": "50%", "--my": "50%" } as CSSProperties}
      >
        <span className="pc-inner">
          <span className="pc-face pc-front">
            {photo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={photo} alt={name} />
            ) : (
              <span className="pc-placeholder">
                <b>{initials}</b>
                <small>your photo here ✦</small>
              </span>
            )}
            <span className="pc-holo" />
            <span className="pc-strip">
              <b>{name.split(" ")[0]}</b>
              {album && <span>✦ {album}</span>}
            </span>
          </span>
          <span className="pc-face pc-back">
            <span className="pc-back-title">Member profile</span>
            {back.map((b) => (
              <span className="pc-row" key={b.label}>
                <span>{b.label}</span>
                <b>{b.value}</b>
              </span>
            ))}
            <span className="pc-sign">{name.split(" ")[0]} ♡</span>
            <span className="pc-barcode" />
          </span>
        </span>
      </button>
      <span className="pc-tip">tap to flip ↻</span>
    </div>
  );
}
