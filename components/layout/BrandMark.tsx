// Graceful brand mark: a sun rising over a sound wave. Pure SVG so it
// renders on the server and inherits size from its container.
export function BrandMark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="gm-sky" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3d6bff" />
          <stop offset="1" stopColor="#1b3fc4" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="9" fill="url(#gm-sky)" />
      <circle cx="16" cy="17" r="6.5" fill="#ffcf33" />
      <path
        d="M4 21.5c2.4 0 2.4-3 4.8-3s2.4 3 4.8 3 2.4-3 4.8-3 2.4 3 4.8 3 2.4-3 4.8-3"
        fill="none"
        stroke="#fff"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
