export function DiamondDivider() {
  return (
    <div className="relative z-10 w-full flex items-center justify-center py-gutter-md" aria-hidden="true">
      <svg className="w-36 h-6 text-outline" viewBox="0 0 144 24" fill="none">
        <line x1="8" y1="12" x2="60" y2="12" stroke="currentColor" strokeWidth="1" />
        <rect x="67" y="7" width="10" height="10" transform="rotate(45 72 12)" stroke="currentColor" strokeWidth="1" />
        <line x1="84" y1="12" x2="136" y2="12" stroke="currentColor" strokeWidth="1" />
      </svg>
    </div>
  );
}
