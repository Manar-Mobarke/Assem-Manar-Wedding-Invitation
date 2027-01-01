export function FloralDivider() {
  return (
    <div className="relative z-10 w-full flex items-center justify-center py-gutter-md" aria-hidden="true">
      <svg className="w-72 h-11 sm:w-80 sm:h-12" viewBox="0 0 224 32" fill="none">
        <line x1="8" y1="16" x2="78" y2="16" stroke="#B8C7DF" strokeWidth="1" />
        <line x1="146" y1="16" x2="216" y2="16" stroke="#B8C7DF" strokeWidth="1" />

        {/* Left eucalyptus leaves */}
        <ellipse
          cx="93"
          cy="16"
          rx="7"
          ry="3.6"
          transform="rotate(-18 93 16)"
          fill="#B6D0C4"
          fillOpacity="0.8"
          stroke="#7E9F8E"
          strokeWidth="0.7"
        />
        <ellipse
          cx="85"
          cy="13"
          rx="5"
          ry="2.6"
          transform="rotate(-35 85 13)"
          fill="#C9DED4"
          fillOpacity="0.8"
          stroke="#7E9F8E"
          strokeWidth="0.7"
        />

        {/* Right eucalyptus leaves */}
        <ellipse
          cx="131"
          cy="16"
          rx="7"
          ry="3.6"
          transform="rotate(18 131 16)"
          fill="#B6D0C4"
          fillOpacity="0.8"
          stroke="#7E9F8E"
          strokeWidth="0.7"
        />
        <ellipse
          cx="139"
          cy="13"
          rx="5"
          ry="2.6"
          transform="rotate(35 139 13)"
          fill="#C9DED4"
          fillOpacity="0.8"
          stroke="#7E9F8E"
          strokeWidth="0.7"
        />

        {/* Center ivory rose */}
        <g transform="translate(112, 16)">
          <circle cx="0" cy="0" r="7.5" fill="#FAF6EE" stroke="#CBBFA8" strokeWidth="0.9" />
          <path
            d="M-3.5 -1C-1.8 -3.8 2.8 -3.8 3.5 0C3.5 2.8 0 4.5 -2.6 2.8C-4.4 1.2 -2.6 -1.8 0 -1"
            stroke="#B8A98E"
            strokeWidth="0.9"
            fill="none"
          />
        </g>
      </svg>
    </div>
  );
}
