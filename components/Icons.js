// ============================================================================
// A small, consistent stroke-icon set used across PomeGaurd instead of emoji.
// Emoji render differently across operating systems and read as informal for
// a diagnostic tool, so every icon here shares the same stroke width, corner
// radius, and viewBox for a cohesive, professional feel.
// ============================================================================

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export function IconLeaf({ size = 18, className }) {
  return (
    <svg width={size} height={size} className={className} {...base}>
      <path d="M5 19c0-7.5 4.5-13 13.5-14 .8 8.5-3.5 14.5-13.5 14Z" />
      <path d="M6.5 17.5 15 9" />
    </svg>
  );
}

export function IconMenu({ size = 20, className }) {
  return (
    <svg width={size} height={size} className={className} {...base}>
      <path d="M3.5 6.5h17M3.5 12h17M3.5 17.5h17" />
    </svg>
  );
}

export function IconClose({ size = 20, className }) {
  return (
    <svg width={size} height={size} className={className} {...base}>
      <path d="M5.5 5.5l13 13M18.5 5.5l-13 13" />
    </svg>
  );
}

export function IconBolt({ size = 20, className }) {
  return (
    <svg width={size} height={size} className={className} {...base}>
      <path d="M12.5 2.5 4 14h6.2l-.9 7.5L20 9h-6.3l.8-6.5Z" strokeLinejoin="round" />
    </svg>
  );
}

export function IconTarget({ size = 20, className }) {
  return (
    <svg width={size} height={size} className={className} {...base}>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="12" cy="12" r="0.6" fill="currentColor" />
    </svg>
  );
}

export function IconClipboard({ size = 20, className }) {
  return (
    <svg width={size} height={size} className={className} {...base}>
      <rect x="6" y="4.5" width="12" height="16" rx="2" />
      <path d="M9.5 4.5V3.8A1.3 1.3 0 0 1 10.8 2.5h2.4a1.3 1.3 0 0 1 1.3 1.3v.7" />
      <path d="M9 11h6M9 14.5h6M9 8.5h3" />
    </svg>
  );
}

export function IconCamera({ size = 20, className }) {
  return (
    <svg width={size} height={size} className={className} {...base}>
      <path d="M4 8.5A1.5 1.5 0 0 1 5.5 7h2l1-2h7l1 2h2A1.5 1.5 0 0 1 20 8.5v9A1.5 1.5 0 0 1 18.5 19h-13A1.5 1.5 0 0 1 4 17.5Z" />
      <circle cx="12" cy="12.5" r="3.4" />
    </svg>
  );
}

export function IconBarChart({ size = 20, className }) {
  return (
    <svg width={size} height={size} className={className} {...base}>
      <path d="M4.5 19.5v-6M11 19.5V8M17.5 19.5v-3.5M4 19.5h16" />
    </svg>
  );
}

export function IconClock({ size = 20, className }) {
  return (
    <svg width={size} height={size} className={className} {...base}>
      <circle cx="12" cy="12" r="8.2" />
      <path d="M12 7.5V12l3 2" />
    </svg>
  );
}

export function IconSearch({ size = 20, className }) {
  return (
    <svg width={size} height={size} className={className} {...base}>
      <circle cx="10.8" cy="10.8" r="6.3" />
      <path d="m19 19-3.5-3.5" />
    </svg>
  );
}

export function IconUpload({ size = 24, className }) {
  return (
    <svg width={size} height={size} className={className} {...base}>
      <path d="M12 15.5V4.5M8 8.5 12 4.5 16 8.5" />
      <path d="M4.5 15.5v2.8A1.7 1.7 0 0 0 6.2 20h11.6a1.7 1.7 0 0 0 1.7-1.7v-2.8" />
    </svg>
  );
}

export function IconAlertTriangle({ size = 18, className }) {
  return (
    <svg width={size} height={size} className={className} {...base}>
      <path d="M12 4.2 21 19H3Z" strokeLinejoin="round" />
      <path d="M12 10v4" />
      <circle cx="12" cy="16.7" r="0.65" fill="currentColor" />
    </svg>
  );
}

export function IconInfo({ size = 18, className }) {
  return (
    <svg width={size} height={size} className={className} {...base}>
      <circle cx="12" cy="12" r="8.2" />
      <path d="M12 11v5.2" />
      <circle cx="12" cy="8.1" r="0.65" fill="currentColor" />
    </svg>
  );
}

export function IconRotate({ size = 16, className }) {
  return (
    <svg width={size} height={size} className={className} {...base}>
      <path d="M4.5 12a7.5 7.5 0 1 1 2.4 5.5" />
      <path d="M4.5 17v-4.5H9" />
    </svg>
  );
}
