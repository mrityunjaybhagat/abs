import "./HeroSchematic.css";

// The hero's "thesis" visual: instead of a stock photo or an abstract
// gradient, a line-art cross-section of a building showing the four
// systems ABS actually builds and maintains — HVAC ducting, an electrical
// riser with panel boards, a plumbing/fire-fighting riser with sprinkler
// heads, and a rooftop chiller unit. It's the brief's own subject matter,
// drawn like a services drawing rather than illustrated like a poster.
export default function HeroSchematic() {
  return (
    <svg
      className="hero-schematic"
      viewBox="0 0 560 620"
      role="img"
      aria-label="Line diagram of a building's HVAC, electrical, plumbing and fire-fighting systems"
    >
      <defs>
        <pattern id="hs-grid" width="28" height="28" patternUnits="userSpaceOnUse">
          <path d="M28 0H0V28" fill="none" stroke="#D7E3EC" strokeWidth="1" />
        </pattern>
      </defs>

      <rect x="0" y="0" width="560" height="620" fill="url(#hs-grid)" opacity="0.55" />

      {/* Building shell */}
      <rect x="60" y="70" width="360" height="480" rx="2" className="hs-line hs-shell" />
      {/* Floor plates */}
      <path className="hs-line hs-floor" d="M60 190h360M60 310h360M60 430h360" />

      {/* Rooftop chiller / condenser unit */}
      <rect x="120" y="30" width="90" height="40" rx="3" className="hs-line" />
      <path className="hs-line" d="M132 30v-8M150 30v-8M168 30v-8M186 30v-8" />
      <circle cx="165" cy="50" r="11" className="hs-line" />
      <path className="hs-line" d="M165 41v18M156 50h18M158.7 43.7l12.6 12.6M171.3 43.7l-12.6 12.6" />

      {/* HVAC ductwork — top floor */}
      <path className="hs-line hs-accent" d="M210 50h90a10 10 0 0 1 10 10v40h90" />
      <path className="hs-line hs-accent" d="M300 100v40" />
      <rect x="270" y="140" width="60" height="14" rx="2" className="hs-line hs-accent" />
      <path className="hs-line hs-accent" d="M280 154v16M300 154v16M320 154v16" />

      {/* Electrical riser */}
      <path className="hs-line hs-brand" d="M120 570V150" />
      {[190, 310, 430].map((y) => (
        <g key={`panel-${y}`} className="hs-line hs-brand">
          <rect x="95" y={y - 20} width="50" height="30" rx="2" />
          <path d={`M120 ${y - 20}v-10`} />
        </g>
      ))}
      <circle cx="120" cy="150" r="4" className="hs-node" />

      {/* Plumbing / fire-fighting riser with sprinkler heads */}
      <path className="hs-line hs-fire" d="M360 570V160" />
      {[190, 310, 430].map((y) => (
        <g key={`spr-${y}`} className="hs-line hs-fire">
          <path d={`M360 ${y}h30`} />
          <circle cx="392" cy={y} r="4" />
          <path d={`M388 ${y + 4}l-4 6M396 ${y + 4}l4 6`} />
        </g>
      ))}
      <circle cx="360" cy="160" r="4" className="hs-node hs-node--fire" />

      {/* Ground line + service entry */}
      <path className="hs-line" d="M40 570h480" />
      <path className="hs-line" d="M240 570v-30h40v30" />
    </svg>
  );
}
