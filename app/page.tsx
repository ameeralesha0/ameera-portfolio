import type { CSSProperties } from "react";
import {
  profile,
  about,
  journey,
  skills,
  leadership,
  certifications,
  contact,
  concept,
  photocardBack,
  gallery,
} from "@/data/portfolio";
import Projects from "@/components/Projects";
import CopyButton from "@/components/CopyButton";
import StarSky from "@/components/StarSky";
import Photocard from "@/components/Photocard";
import PhotoDeck from "@/components/PhotoDeck";
import SkillBubbles from "@/components/SkillBubbles";
import SparkleCursor from "@/components/SparkleCursor";
import RevealOnScroll from "@/components/RevealOnScroll";
import { Waves, Bubbles } from "@/components/Ocean";

const navLinks = [
  ["about", "About"],
  ["journey", "Journey"],
  ["projects", "Projects"],
  ["skills", "Skills"],
  ["leadership", "Leadership"],
  ["contact", "Contact"],
];

const TITLE = "PORTFOLIO";

export default function Home() {
  const shortName = profile.name.split(" ").slice(0, 2).join(" ");

  return (
    <>
      <SparkleCursor />
      <RevealOnScroll />

      <nav className="nav">
        <div className="nav-inner">
          <a className="logo" href="#top">✦ Ameera</a>
          <div className="links">
            {navLinks.map(([id, label]) => (
              <a key={id} href={`#${id}`}>{label}</a>
            ))}
          </div>
        </div>
      </nav>

      {/* ---------------- HERO: night sky over the sea ---------------- */}
      <header className="hero" id="top">
        <StarSky />
        <div className="moon" aria-hidden="true" />

        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="hello">{shortName}&apos;s</p>
            <h1 className="title">
              <span className="sr-only">{profile.name} — </span>
              {TITLE.split("").map((ch, i) => (
                <span key={i} aria-hidden="true" style={{ "--i": i } as CSSProperties}>{ch}</span>
              ))}
            </h1>
            <div className="chips">
              {profile.chips.map((c) => (
                <span className="chip" key={c}>{c}</span>
              ))}
            </div>
            <div className="btns">
              <a className="btn solid" href="#projects">Play the tracklist ▶</a>
              <a className="btn ghost" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              {profile.behance && (
                <a className="btn ghost" href={profile.behance} target="_blank" rel="noreferrer">Behance</a>
              )}
              {profile.github && (
                <a className="btn ghost" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
              )}
            </div>
          </div>

          <div className="hero-card">
            <Photocard
              photo={profile.photo}
              name={profile.name}
              initials={profile.initials}
              back={photocardBack}
            />
          </div>
        </div>

        <p className="hint">{concept.hint}</p>
        <Waves
          id="hero-wave"
          fills={["rgba(125,211,252,.22)", "rgba(96,165,250,.32)", "rgba(29,100,184,.55)", "var(--sea-top)"]}
        />
      </header>

      <main className="ocean">
        <Bubbles />

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[...concept.ticker, ...concept.ticker].map((t, i) => (
              <span key={i}>{t}<i>✦</i></span>
            ))}
          </div>
        </div>

        {/* ---------------- ABOUT ---------------- */}
        <section className="band" id="about">
          <div className="wrap about-grid">
            <div className="reveal">
              <span className="kicker">01 · Intro</span>
              <h2>{about.heading}</h2>
              <p className="lead">{about.lead}</p>
              {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
            </div>
            <div className="reveal">
              <PhotoDeck photos={gallery} />
            </div>
          </div>
          <div className="wrap facts">
            {about.facts.map((f, i) => (
              <div className="fact glass reveal" key={f.label} style={{ "--i": i } as CSSProperties}>
                <b>{f.value}</b><span>{f.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ---------------- JOURNEY ---------------- */}
        <section className="band" id="journey">
          <div className="wrap">
            <div className="sec-head reveal">
              <div>
                <span className="kicker">02 · Riding the tide</span>
                <h2>My study journey</h2>
              </div>
              <p>From matriculation in Johor to an exchange in Bandung and volunteering in Cebu.</p>
            </div>
            <ol className="route">
              {journey.map((s) => (
                <li className={`stop reveal${s.next ? " next" : ""}`} key={s.title}>
                  <div className="when">{s.when}</div>
                  <div className="dot" aria-hidden="true" />
                  <div className="what glass">
                    <h3>{s.title}{s.next && <span className="tag">Next</span>}</h3>
                    <div className="where">{s.where}</div>
                    <p>{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------------- PROJECTS ---------------- */}
        <Projects />

        {/* ---------------- SKILLS ---------------- */}
        <section className="band" id="skills">
          <div className="wrap">
            <div className="sec-head reveal">
              <div>
                <span className="kicker">04 · Under the sea</span>
                <h2>Skills &amp; tools</h2>
              </div>
              <p>Go on, pop a bubble.</p>
            </div>
            <SkillBubbles groups={skills} />
          </div>
        </section>

        {/* ---------------- LEADERSHIP & CERTS ---------------- */}
        <section className="band" id="leadership">
          <div className="wrap two">
            <div>
              <span className="kicker reveal">05 · Making waves</span>
              <h2 className="reveal">Leadership &amp; volunteering</h2>
              {leadership.map((l) => (
                <div className="item glass reveal" key={l.title}>
                  <h3>{l.title}</h3>
                  <div className="where">{l.where}</div>
                  <p>{l.text}</p>
                </div>
              ))}
            </div>
            <div>
              <span className="kicker reveal">06 · Collected shells</span>
              <h2 className="reveal">Certifications</h2>
              {certifications.map((c) => (
                <div className="cert glass reveal" key={c.title}>
                  <div className="seal">{c.seal}</div>
                  <div><b>{c.title}</b><span>{c.by}</span></div>
                </div>
              ))}
              <p className="note">References available on request.</p>
            </div>
          </div>
        </section>

        {/* ---------------- CONTACT ---------------- */}
        <section className="band contact" id="contact">
          <div className="wrap">
            <div className="bottle" aria-hidden="true">
              <svg viewBox="0 0 120 60">
                <path d="M14 18h62c10 0 16 4 22 8h10v8h-10c-6 4-12 8-22 8H14C6 42 2 36 2 30s4-12 12-12z" fill="rgba(186,230,253,.18)" stroke="#bae6fd" strokeWidth="2" />
                <rect x="108" y="24" width="10" height="12" rx="2" fill="#d6b48a" />
                <g transform="rotate(-4 42 30)">
                  <rect x="20" y="24" width="44" height="12" rx="3" fill="#f3e3c3" />
                  <path d="M26 30h30" stroke="#b68b5a" strokeWidth="1.5" strokeDasharray="3 3" />
                </g>
              </svg>
            </div>
            <span className="kicker reveal">07 · Message in a bottle</span>
            <h2 className="reveal">{contact.heading}</h2>
            <p className="reveal">{contact.text}</p>
            <div className="contact-grid">
              <div className="cbox glass reveal">
                <span>Email</span><b>{profile.email}</b>
                <CopyButton value={profile.email} label="Copy email" />
              </div>
              {profile.phone && (
                <div className="cbox glass reveal">
                  <span>Phone</span><b>{profile.phone}</b>
                  <CopyButton value={profile.phoneRaw} label="Copy number" />
                </div>
              )}
              <div className="cbox glass reveal">
                <span>LinkedIn</span>
                <a href={profile.linkedin} target="_blank" rel="noreferrer">{profile.linkedinLabel}</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <Waves
          id="shore-wave"
          className="shore"
          fills={["rgba(125,211,252,.25)", "rgba(224,242,254,.45)", "rgba(255,255,255,.7)", "var(--sand)"]}
        />
        <div className="footer-inner">
          <a className="to-top" href="#top">swim back up ↑</a>
          <span>© {new Date().getFullYear()} {profile.fullName} · {profile.location}</span>
        </div>
      </footer>
    </>
  );
}
