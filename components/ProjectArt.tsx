import type { ArtKind } from "@/data/portfolio";

// Simple illustrations used when a project has no screenshot yet.
export default function ProjectArt({ kind }: { kind: ArtKind }) {
  const common = { viewBox: "0 0 340 132", preserveAspectRatio: "xMidYMid slice", "aria-hidden": true } as const;

  switch (kind) {
    case "mobile":
      return (
        <svg {...common}>
          <rect width="340" height="132" fill="#1d64b8" />
          <rect x="140" y="14" width="62" height="118" rx="10" fill="#fff" />
          <rect x="146" y="26" width="50" height="70" rx="4" fill="#d7ecfb" />
          <path d="M162 80v-26m6 26v-30m6 30v-28m6 28v-20" stroke="#1d64b8" strokeWidth="5" strokeLinecap="round" />
          <rect x="152" y="102" width="38" height="8" rx="4" fill="#f17fb5" />
          <circle cx="70" cy="50" r="22" fill="none" stroke="rgba(255,255,255,.3)" strokeWidth="3" />
          <circle cx="280" cy="90" r="30" fill="none" stroke="rgba(255,255,255,.2)" strokeWidth="3" />
        </svg>
      );
    case "design":
      return (
        <svg {...common}>
          <rect width="340" height="132" fill="#f17fb5" />
          <rect x="60" y="20" width="220" height="100" rx="8" fill="#fff" />
          <rect x="60" y="20" width="220" height="16" rx="8" fill="#061a3a" />
          <rect x="74" y="48" width="90" height="10" rx="3" fill="#1d64b8" />
          <rect x="74" y="64" width="120" height="6" rx="3" fill="#a9cdea" />
          <rect x="74" y="76" width="100" height="6" rx="3" fill="#a9cdea" />
          <rect x="210" y="48" width="56" height="56" rx="6" fill="#d7ecfb" />
          <rect x="74" y="92" width="50" height="14" rx="7" fill="#f17fb5" />
        </svg>
      );
    case "web":
      return (
        <svg {...common}>
          <rect width="340" height="132" fill="#061a3a" />
          <g fontFamily="monospace" fontSize="13" fill="#7dd3fc">
            <text x="30" y="40">Route::get(&apos;/customers&apos;,</text>
            <text x="46" y="62" fill="#f9a8d4">[CustomerController::class,</text>
            <text x="62" y="84">&apos;index&apos;]);</text>
            <text x="30" y="106" fill="#d7ecfb">Customer::factory(50)-&gt;create();</text>
          </g>
        </svg>
      );
    case "iot":
      return (
        <svg {...common}>
          <rect width="340" height="132" fill="#d7ecfb" />
          <path d="M70 66h60M190 66h60M160 36V16" fill="none" stroke="#1d64b8" strokeWidth="3" />
          <rect x="30" y="46" width="40" height="40" rx="6" fill="#1d64b8" />
          <rect x="130" y="36" width="60" height="60" rx="8" fill="#061a3a" />
          <text x="160" y="72" textAnchor="middle" fontFamily="Inter" fontSize="12" fill="#fff">MQTT</text>
          <rect x="250" y="46" width="60" height="40" rx="6" fill="#f17fb5" />
          <text x="280" y="70" textAnchor="middle" fontFamily="Inter" fontSize="11" fill="#fff">alert</text>
        </svg>
      );
    case "security":
      return (
        <svg {...common}>
          <rect width="340" height="132" fill="#0a2a52" />
          <path d="M170 18l44 16v30c0 28-20 44-44 52-24-8-44-24-44-52V34z" fill="#1d64b8" stroke="#fff" strokeWidth="3" />
          <rect x="156" y="58" width="28" height="22" rx="3" fill="#fff" />
          <path d="M162 58v-8a8 8 0 0116 0v8" fill="none" stroke="#fff" strokeWidth="3" />
        </svg>
      );
    case "qa":
      return (
        <svg {...common}>
          <rect width="340" height="132" fill="#fff" />
          {["Usability", "Performance", "Reliability"].map((label, i) => (
            <g key={label} transform={`translate(90 ${26 + i * 28})`} fontFamily="Inter" fontSize="13">
              <rect width="160" height="22" rx="4" fill="#d7ecfb" />
              <path d="M10 11l5 5 9-10" stroke="#1d64b8" strokeWidth="3" fill="none" />
              <text x="34" y="16" fill="#061a3a">{label}</text>
            </g>
          ))}
        </svg>
      );
    case "robot":
      return (
        <svg {...common}>
          <rect width="340" height="132" fill="#d7ecfb" />
          <rect x="110" y="72" width="120" height="34" rx="6" fill="#1d64b8" />
          <circle cx="132" cy="112" r="12" fill="#061a3a" />
          <circle cx="208" cy="112" r="12" fill="#061a3a" />
          <path d="M170 72V44l40-20 22 14" stroke="#061a3a" strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M232 38l10-8m-10 8l12 4" stroke="#f17fb5" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );
  }
}
