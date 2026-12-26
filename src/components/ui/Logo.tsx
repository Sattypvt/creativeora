export function LogoMark({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={className}
      role="img"
      aria-label="Creativeora logo"
      fill="none"
    >
      <defs>
        <linearGradient id="cg-grad" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#8B5CF6" />
          <stop offset="0.5" stopColor="#D946EF" />
          <stop offset="1" stopColor="#3B82F6" />
        </linearGradient>
      </defs>

      {/* Rounded square badge */}
      <rect x="1" y="1" width="38" height="38" rx="11" fill="#0d0d16" />
      <rect x="1" y="1" width="38" height="38" rx="11" stroke="url(#cg-grad)" strokeWidth="1.6" />

      {/* C arc */}
      <path
        d="M28.5 13.5 A11.5 11.5 0 1 0 28.5 26.5"
        stroke="url(#cg-grad)"
        strokeWidth="3.6"
        strokeLinecap="round"
      />

      {/* Growth node + connector on the arc opening */}
      <circle cx="28.5" cy="26.5" r="2.6" fill="url(#cg-grad)" />
      <circle cx="28.5" cy="26.5" r="4.9" stroke="url(#cg-grad)" strokeWidth="1.1" opacity="0.45" />
    </svg>
  );
}

export function LogoLockup({ subtle = false }: { subtle?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark className="h-9 w-9" />
      <span className="font-display text-lg font-semibold tracking-tight">
        {subtle ? (
          'Creativeora'
        ) : (
          <>
            Creative<span className="text-gradient">ora</span>
          </>
        )}
      </span>
    </span>
  );
}
