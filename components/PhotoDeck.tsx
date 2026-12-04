"use client";

import { useState, type CSSProperties } from "react";

type Photo = { src: string; caption: string };

// A small stack of photocards. Clicking sends the top card to the back.
export default function PhotoDeck({ photos }: { photos: Photo[] }) {
  const [order, setOrder] = useState(() => photos.map((_, i) => i));
  const top = photos[order[0]];

  return (
    <div className="deck-wrap">
      <button
        type="button"
        className="deck"
        onClick={() => setOrder((o) => [...o.slice(1), o[0]])}
        aria-label={`Photo: ${top?.caption}. Click for the next photo`}
      >
        {order.map((idx, pos) => {
          const p = photos[idx];
          return (
            <span
              key={idx}
              className={`deck-card${pos > 3 ? " hidden" : ""}`}
              style={{ "--pos": pos, "--hue": idx, zIndex: photos.length - pos } as CSSProperties}
              aria-hidden={pos !== 0}
            >
              {p.src ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={p.src} alt={p.caption} />
              ) : (
                <span className="deck-ph">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 2c.6 5.4 4.6 9.4 10 10-5.4.6-9.4 4.6-10 10-.6-5.4-4.6-9.4-10-10 5.4-.6 9.4-4.6 10-10z" />
                  </svg>
                  <small>add a photo</small>
                </span>
              )}
              <span className="deck-cap">{p.caption}</span>
            </span>
          );
        })}
      </button>
      <p className="deck-hint">tap the cards to shuffle ✦</p>
    </div>
  );
}
