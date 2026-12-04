"use client";

import { useState, type CSSProperties } from "react";
import { projects } from "@/data/portfolio";
import ProjectArt from "./ProjectArt";

export default function Projects() {
  const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];
  const [active, setActive] = useState("All");
  const shown = projects
    .map((p, i) => ({ ...p, track: i + 1 }))
    .filter((p) => active === "All" || p.category === active);

  return (
    <section className="band" id="projects">
      <div className="wrap">
        <div className="sec-head reveal">
          <div>
            <span className="kicker">03 · The tracklist</span>
            <h2>Selected projects</h2>
          </div>
          <p>Academic and competition work, from mobile apps to IoT and security. Pick a genre ↓</p>
        </div>

        <div className="filters" role="group" aria-label="Filter projects">
          {categories.map((c) => (
            <button key={c} type="button" aria-pressed={c === active} onClick={() => setActive(c)}>
              {c}
            </button>
          ))}
        </div>

        <div className="grid" key={active}>
          {shown.map((p, i) => (
            <article className="proj" key={p.title} style={{ "--i": i } as CSSProperties}>
              <div className="art">
                {p.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.image} alt={`${p.title} screenshot`} />
                ) : (
                  <ProjectArt kind={p.art} />
                )}
                <span className="track-no">Track {String(p.track).padStart(2, "0")}</span>
                {p.badge && <span className="badge">★ {p.badge}</span>}
              </div>
              <div className="proj-body">
                <h3>{p.title}</h3>
                <div className="meta">{p.meta}</div>
                <p>{p.description}</p>
                <ul>
                  {p.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                <div className="stack-tags">
                  {p.stack.map((s) => (
                    <span key={s}>{s}</span>
                  ))}
                </div>
                {p.link && (
                  <a className="proj-link" href={p.link} target="_blank" rel="noreferrer">
                    View project →
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
