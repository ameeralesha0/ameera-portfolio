"use client";

import { useState, type CSSProperties } from "react";

type Group = { heading: string; items: string[] };

// Skills as floating bubbles. Click one to pop it — it floats back a moment later.
export default function SkillBubbles({ groups }: { groups: Group[] }) {
  const [popped, setPopped] = useState<string[]>([]);

  function pop(key: string) {
    if (popped.includes(key)) return;
    setPopped((p) => [...p, key]);
    setTimeout(() => setPopped((p) => p.filter((k) => k !== key)), 1500);
  }

  return (
    <div className="skills-grid">
      {groups.map((g, gi) => (
        <div className="skill-group glass reveal" key={g.heading}>
          <h3>{g.heading}</h3>
          <div className="bubbles">
            {g.items.map((item, i) => {
              const key = `${g.heading}-${item}`;
              return (
                <button
                  type="button"
                  key={key}
                  className={`bubble${popped.includes(key) ? " popped" : ""}`}
                  style={{ "--d": `${((gi * 5 + i) * 0.43) % 3}s` } as CSSProperties}
                  onClick={() => pop(key)}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
