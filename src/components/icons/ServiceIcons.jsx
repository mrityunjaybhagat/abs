// Consistent line-art "schematic" icon set — stroke only, no fills,
// so every icon reads as a technical drawing rather than a stock glyph.
const base = {
  viewBox: "0 0 48 48",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export function IconHVAC(props) {
  return (
    <svg {...base} {...props}>
      <rect x="6" y="10" width="20" height="14" rx="1.5" />
      <path d="M26 14h9a3 3 0 0 1 3 3v3a3 3 0 0 1-3 3h-9" />
      <path d="M11 24v6a3 3 0 0 0 3 3h4" />
      <path d="M22 24v9" />
      <path d="M11 14v-3" />
      <path d="M16 14v-3" />
      <path d="M21 14v-3" />
      <circle cx="34" cy="35" r="3.4" />
      <path d="M34 31.6V29M34 41v-2.6M30.6 35H28M40 35h-2.6M31.4 32.4l-1.7-1.7M38.3 39.3l-1.7-1.7M31.4 37.6l-1.7 1.7M38.3 30.7l-1.7 1.7" />
    </svg>
  );
}

export function IconElectrical(props) {
  return (
    <svg {...base} {...props}>
      <rect x="14" y="6" width="16" height="10" rx="1.2" />
      <path d="M18 16v4M26 16v4" />
      <path d="M18 20h8v6h-8z" />
      <path d="M22 26v4" />
      <path d="M10 30h28" />
      <path d="M14 30v6M22 30v10M30 30v6M34 30v4" />
      <path d="M25 36l-4 5h3l-3 4" />
    </svg>
  );
}

export function IconFireFighting(props) {
  return (
    <svg {...base} {...props}>
      <path d="M22 6c0 5-6 7-6 13a6 6 0 0 0 12 0c0-2-1.4-3-1.4-3s.2 2-1.6 3c1-3-1-4-1-7-1 2-2.4 2.6-2.4 4.6" />
      <path d="M12 40h24" />
      <path d="M18 40v-3a6 6 0 0 1 12 0v3" />
    </svg>
  );
}

export function IconPlumbing(props) {
  return (
    <svg {...base} {...props}>
      <path d="M8 12h10v8a6 6 0 0 0 6 6h4" />
      <path d="M28 26h6a4 4 0 0 1 4 4v2" />
      <circle cx="38" cy="36" r="4" />
      <path d="M8 12v-4M18 12v-4" />
      <path d="M8 8h10" />
    </svg>
  );
}

export function IconFacilityMgmt(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="24" cy="24" r="6" />
      <path d="M24 13v4M24 31v4M35 24h-4M17 24h-4M31.8 16.2l-2.8 2.8M19 26l-2.8 2.8M31.8 31.8l-2.8-2.8M19 22l-2.8-2.8" />
    </svg>
  );
}

export function IconDataCentre(props) {
  return (
    <svg {...base} {...props}>
      <rect x="10" y="8" width="28" height="9" rx="1.2" />
      <rect x="10" y="20" width="28" height="9" rx="1.2" />
      <rect x="10" y="32" width="28" height="8" rx="1.2" />
      <circle cx="15" cy="12.5" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="15" cy="24.5" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="15" cy="36" r="1.1" fill="currentColor" stroke="none" />
      <path d="M20 12.5h13M20 24.5h13M20 36h13" />
    </svg>
  );
}

export function IconRail(props) {
  return (
    <svg {...base} {...props}>
      <rect x="12" y="8" width="24" height="22" rx="4" />
      <path d="M12 18h24" />
      <path d="M18 8v10M30 8v10" />
      <circle cx="18" cy="35" r="2.6" />
      <circle cx="30" cy="35" r="2.6" />
      <path d="M14 30l-3 6M34 30l3 6" />
    </svg>
  );
}

export function IconPurchase(props) {
  return (
    <svg {...base} {...props}>
      <path d="M10 12h4l3 18h16" />
      <circle cx="21" cy="36" r="2.2" />
      <circle cx="33" cy="36" r="2.2" />
      <path d="M17 18h22l-2.4 10H19.6" />
    </svg>
  );
}

export function IconPin(props) {
  return (
    <svg {...base} {...props}>
      <path d="M24 42s12-11.6 12-21A12 12 0 0 0 12 21c0 9.4 12 21 12 21z" />
      <circle cx="24" cy="20.5" r="4" />
    </svg>
  );
}

export function IconMail(props) {
  return (
    <svg {...base} {...props}>
      <rect x="7" y="12" width="34" height="24" rx="2" />
      <path d="M8 14l16 13 16-13" />
    </svg>
  );
}

export function IconClock(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="24" cy="24" r="16" />
      <path d="M24 15v9l7 4" />
    </svg>
  );
}

export function IconArrowRight(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function IconMenu(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" {...props}>
      <path d="M3 6h18M3 12h18M3 18h18" />
    </svg>
  );
}

export function IconClose(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" {...props}>
      <path d="M5 5l14 14M19 5L5 19" />
    </svg>
  );
}

export function IconCheck(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M5 12l5 5L19 7" />
    </svg>
  );
}
