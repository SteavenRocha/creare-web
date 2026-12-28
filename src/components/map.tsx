/** Mapa referencial: solo ilustra, no representa calles reales. */
export function ReferenceMap() {
  return (
    <svg viewBox="0 0 332 268" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full" aria-hidden>
      <rect width="332" height="268" fill="#f1ecf5" />
      <path fill="#ddebdd" d="M0 0h72v48H0zM246 196h86v72h-86z" />
      <g stroke="#fff" fill="none">
        <path strokeWidth="9" d="M0 52h332M0 130h332M0 192h332M98 0v268M176 0v268M240 0v268M306 0v268M44 52v216" />
        <path strokeWidth="16" d="M-10 262 342 62" />
      </g>
      <path
        fill="#70458d"
        d="M158 84c-14.4 0-26 11.6-26 26 0 19.5 26 42 26 42s26-22.5 26-42c0-14.4-11.6-26-26-26Z"
      />
      <circle cx="158" cy="110" r="9" fill="#fff" />
    </svg>
  );
}
