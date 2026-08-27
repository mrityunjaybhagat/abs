// The recurring "signature" motif: a single right-angled trace line with
// junction nodes, echoing conduit/ducting routing on an MEP drawing.
// Reused (at different scales) as section dividers, hero linework and the
// team org-chart connectors, so the whole site reads as one drawing set.
export default function SchematicDivider({ tone = "light", className = "" }) {
  const stroke = tone === "dark" ? "rgba(255,255,255,0.22)" : "#C9D0CC";
  const node = tone === "dark" ? "#7FB4E0" : "#2272B9";
  return (
    <svg
      className={className}
      viewBox="0 0 1200 48"
      preserveAspectRatio="none"
      width="100%"
      height="48"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M0 24 H420 V8 H600 V40 H780 V24 H1200"
        fill="none"
        stroke={stroke}
        strokeWidth="1.4"
      />
      <circle cx="420" cy="24" r="3.5" fill={node} />
      <circle cx="600" cy="24" r="3.5" fill={node} />
      <circle cx="780" cy="24" r="3.5" fill={node} />
    </svg>
  );
}
