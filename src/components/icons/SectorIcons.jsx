const base = {
  viewBox: "0 0 48 48",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export function IconIndustrial(props) {
  return (
    <svg {...base} {...props}>
      <path d="M6 40V22l9 6v-6l9 6v-6l9 6V14l9 8v18z" />
      <path d="M6 40h33" />
      <path d="M30 14v-3M30 8l2 3h-4z" />
    </svg>
  );
}

export function IconHospital(props) {
  return (
    <svg {...base} {...props}>
      <rect x="10" y="10" width="28" height="30" rx="1.5" />
      <path d="M24 18v12M18 24h12" />
      <path d="M16 40v-6h6v6M26 40v-6h6v6" />
    </svg>
  );
}

export function IconAirport(props) {
  return (
    <svg {...base} {...props}>
      <path d="M22 8l2 10 14 8v3l-14-4v8l4 3v3l-6-2-6 2v-3l4-3v-8l-14 4v-3l14-8z" />
    </svg>
  );
}

export function IconPharma(props) {
  return (
    <svg {...base} {...props}>
      <rect x="17" y="6" width="14" height="36" rx="7" />
      <path d="M17 22h14" />
      <path d="M24 12v6" />
    </svg>
  );
}

export function IconMall(props) {
  return (
    <svg {...base} {...props}>
      <path d="M12 16l2-8h20l2 8" />
      <path d="M9 16h30v22H9z" />
      <path d="M19 38v-9a5 5 0 0 1 10 0v9" />
    </svg>
  );
}

export function IconOffice(props) {
  return (
    <svg {...base} {...props}>
      <rect x="14" y="6" width="20" height="34" rx="1.2" />
      <path d="M19 13h3M26 13h3M19 20h3M26 20h3M19 27h3M26 27h3" />
      <path d="M20 40v-7h8v7" />
    </svg>
  );
}

export function IconHotel(props) {
  return (
    <svg {...base} {...props}>
      <path d="M8 40V16l16-9 16 9v24" />
      <path d="M8 40h32" />
      <path d="M18 40V26h12v14" />
      <circle cx="26" cy="32" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconRailway(props) {
  return (
    <svg {...base} {...props}>
      <rect x="11" y="9" width="26" height="22" rx="4" />
      <path d="M11 19h26" />
      <path d="M17 9v10M31 9v10" />
      <circle cx="17" cy="36" r="2.4" />
      <circle cx="31" cy="36" r="2.4" />
      <path d="M13 31l-3 6M35 31l3 6" />
    </svg>
  );
}
