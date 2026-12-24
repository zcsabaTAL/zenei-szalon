export interface SalonLogoProps {
  readonly className?: string;
}

export function SalonLogo({ className }: SalonLogoProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      width="34"
      height="34"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className ? `salon-logo ${className}` : 'salon-logo'}
    >
      {/* Rounded architectural crest */}
      <rect
        x="2"
        y="2"
        width="36"
        height="36"
        rx="10"
        fill="var(--bg-surface-elevated)"
        stroke="var(--accent-brass)"
        strokeWidth="1.6"
      />
      <rect
        x="4.75"
        y="4.75"
        width="30.5"
        height="30.5"
        rx="7.5"
        stroke="currentColor"
        strokeOpacity="0.18"
        strokeWidth="1"
      />

      {/* Subtle salon burgundy medallion backdrop */}
      <circle
        cx="20"
        cy="20"
        r="11.5"
        fill="var(--accent-burgundy-soft)"
      />

      {/* Minimal 3-line musical staff */}
      <line
        x1="8.5"
        y1="15.5"
        x2="31.5"
        y2="15.5"
        stroke="currentColor"
        strokeOpacity="0.28"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <line
        x1="8.5"
        y1="20"
        x2="31.5"
        y2="20"
        stroke="currentColor"
        strokeOpacity="0.28"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <line
        x1="8.5"
        y1="24.5"
        x2="31.5"
        y2="24.5"
        stroke="currentColor"
        strokeOpacity="0.28"
        strokeWidth="1"
        strokeLinecap="round"
      />

      {/* Warm brass salon lyre and tuning-fork emblem */}
      <path
        d="M14.2 11.2 C12.4 15.2, 12.6 22.8, 20 25.4 C27.4 22.8, 27.6 15.2, 25.8 11.2"
        stroke="var(--accent-brass)"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line
        x1="15.4"
        y1="12.6"
        x2="24.6"
        y2="12.6"
        stroke="var(--accent-brass)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <line
        x1="17.8"
        y1="12.8"
        x2="17.8"
        y2="23.6"
        stroke="currentColor"
        strokeOpacity="0.65"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      <line
        x1="22.2"
        y1="12.8"
        x2="22.2"
        y2="23.6"
        stroke="currentColor"
        strokeOpacity="0.65"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      <line
        x1="20"
        y1="25.4"
        x2="20"
        y2="30.8"
        stroke="var(--accent-brass)"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <line
        x1="15.8"
        y1="31.2"
        x2="24.2"
        y2="31.2"
        stroke="var(--accent-brass)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* Acoustic heart notehead */}
      <circle
        cx="20"
        cy="19.2"
        r="2.2"
        fill="var(--accent-burgundy)"
        stroke="var(--bg-surface-elevated)"
        strokeWidth="0.9"
      />
    </svg>
  );
}
