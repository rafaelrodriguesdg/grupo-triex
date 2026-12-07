// Ícones de traço dos blocos e das ações da lista de estrutura.

const BLOCK_PATHS = {
  hero: <><rect x="2.5" y="3" width="15" height="14" rx="1.5" /><path d="M5.5 6.5h9M5.5 9h6" /><rect x="5.5" y="11.5" width="5" height="2.5" rx="1" /></>,
  section: <><path d="M3 4.5h2.5v6M3 10.5h5" /><path d="M11 5h6M11 8h6M11 11h4M3 14.5h14" /></>,
  quote: <><path d="M4 12.5c0-3 1.2-5 3.5-6M10.5 12.5c0-3 1.2-5 3.5-6" /><circle cx="5" cy="13" r="1.5" /><circle cx="11.5" cy="13" r="1.5" /></>,
  numlist: <><path d="M3 4.5h1.5v4M3 8.5h3" /><path d="M3 12.5h3l-3 3h3" /><path d="M9 6.5h8M9 14h8" /></>,
  panel: <><rect x="2.5" y="4" width="15" height="12" rx="2" /><path d="M5.5 7.5h9" /><rect x="5.5" y="10.5" width="6" height="2.5" rx="1" /></>,
  highlight: <><rect x="3" y="4.5" width="14" height="12" rx="1.5" /><path d="M3 8.5h14M7 3v3M13 3v3" /><path d="M6.5 12h3" /></>,
  headline: <path d="M4 4.5h12M10 4.5V16M7.5 16h5" />,
  paragraph: <path d="M3 5h14M3 8.5h14M3 12h14M3 15.5h8" />,
  image: <><rect x="2.5" y="3.5" width="15" height="13" rx="1.5" /><circle cx="7" cy="8" r="1.5" /><path d="M2.5 14l4.5-4 3.5 3 2.5-2 4.5 3.5" /></>,
  button: <><rect x="2.5" y="6" width="15" height="7" rx="3.5" /><path d="M6.5 9.5h7" /></>,
  divider: <><path d="M2.5 10h15" /><path d="M6 5.5h8M6 14.5h8" strokeOpacity="0.45" /></>,
  signature: <><path d="M2.5 14c2-4 3.5-7 4.5-7s-1 6 .5 6 2.5-4 3.5-4-.5 3 1 3 2-1.5 3.5-1.5" /><path d="M2.5 17h15" /></>,
};

export function BlockIcon({ type, size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" stroke="#002048" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {BLOCK_PATHS[type] || BLOCK_PATHS.paragraph}
    </svg>
  );
}

const ACTION_PATHS = {
  up: <path d="M8 12.5V3.5M4.5 7L8 3.5 11.5 7" />,
  down: <path d="M8 3.5v9M4.5 9L8 12.5 11.5 9" />,
  dup: <><rect x="5.5" y="5.5" width="7.5" height="7.5" rx="1" /><path d="M3 10.5V4a1 1 0 0 1 1-1h6.5" /></>,
  del: <path d="M4 4l8 8M12 4l-8 8" />,
};

export function ActionIcon({ kind }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#48566d" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ACTION_PATHS[kind]}
    </svg>
  );
}
