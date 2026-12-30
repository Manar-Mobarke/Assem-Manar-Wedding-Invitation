export function BackgroundPattern() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden z-0" aria-hidden="true">
      <svg className="absolute -top-6 -right-6 w-40 h-40 text-outline-variant opacity-35" viewBox="0 0 160 160" fill="none">
        <rect x="30" y="30" width="100" height="100" stroke="currentColor" strokeWidth="0.8" />
        <rect x="30" y="30" width="100" height="100" transform="rotate(45 80 80)" stroke="currentColor" strokeWidth="0.8" />
        <circle cx="80" cy="80" r="50" stroke="currentColor" strokeWidth="0.6" />
        <circle cx="80" cy="80" r="26" stroke="currentColor" strokeWidth="0.6" />
      </svg>

      <svg className="absolute -top-6 -left-6 w-40 h-40 text-outline-variant opacity-35" viewBox="0 0 160 160" fill="none">
        <rect x="30" y="30" width="100" height="100" stroke="currentColor" strokeWidth="0.8" />
        <rect x="30" y="30" width="100" height="100" transform="rotate(45 80 80)" stroke="currentColor" strokeWidth="0.8" />
        <circle cx="80" cy="80" r="50" stroke="currentColor" strokeWidth="0.6" />
      </svg>

      <svg className="absolute top-1/4 -left-24 w-64 h-64 text-outline-variant opacity-25" viewBox="0 0 240 240" fill="none">
        <circle cx="100" cy="110" r="85" stroke="currentColor" strokeWidth="1" />
        <circle cx="145" cy="135" r="75" stroke="currentColor" strokeWidth="1" />
      </svg>

      <svg className="absolute top-2/3 -right-24 w-64 h-64 text-outline-variant opacity-25" viewBox="0 0 240 240" fill="none">
        <circle cx="120" cy="110" r="85" stroke="currentColor" strokeWidth="1" />
        <circle cx="85" cy="145" r="70" stroke="currentColor" strokeWidth="1" />
      </svg>

      <svg className="absolute -bottom-8 -left-8 w-40 h-40 text-outline-variant opacity-30" viewBox="0 0 160 160" fill="none">
        <rect x="30" y="30" width="100" height="100" stroke="currentColor" strokeWidth="0.8" />
        <rect x="30" y="30" width="100" height="100" transform="rotate(45 80 80)" stroke="currentColor" strokeWidth="0.8" />
        <circle cx="80" cy="80" r="46" stroke="currentColor" strokeWidth="0.6" />
      </svg>
    </div>
  );
}
