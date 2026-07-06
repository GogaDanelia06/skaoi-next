/**
 * Custom layered alpine scene for the hero — pure SVG, watermark-free and
 * always renders crisply. Colours come from theme CSS variables so the scene
 * flips between the dark (night) and light (bluebird day) themes.
 */
export function HeroBackdrop({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="hero-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--sky-1)" />
          <stop offset="0.55" stopColor="var(--sky-2)" />
          <stop offset="1" stopColor="var(--sky-3)" />
        </linearGradient>
        <radialGradient id="hero-glow" cx="0.78" cy="0.3" r="0.5">
          <stop offset="0" stopColor="var(--scene-glow)" />
          <stop offset="1" stopColor="var(--scene-glow)" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* sky + glow */}
      <rect width="1440" height="900" fill="url(#hero-sky)" />
      <rect width="1440" height="900" fill="url(#hero-glow)" />

      {/* sun / moon */}
      <circle cx="1123" cy="240" r="70" fill="var(--celest)" opacity="0.95" />
      <circle cx="1123" cy="240" r="120" fill="var(--celest)" opacity="0.12" />

      {/* stars / sparkles */}
      <g fill="var(--star)">
        <circle cx="180" cy="120" r="1.6" opacity="0.7" />
        <circle cx="360" cy="80" r="1.2" opacity="0.5" />
        <circle cx="520" cy="150" r="1.4" opacity="0.6" />
        <circle cx="760" cy="90" r="1.1" opacity="0.5" />
        <circle cx="300" cy="220" r="1.2" opacity="0.45" />
        <circle cx="900" cy="160" r="1.3" opacity="0.5" />
      </g>

      {/* back range */}
      <path
        d="M0 520 L180 430 L320 486 L470 400 L640 470 L820 408 L1010 476 L1200 418 L1440 492 L1440 900 L0 900 Z"
        fill="var(--mtn-back)"
        opacity="0.55"
      />
      {/* mid range */}
      <path
        d="M0 606 L160 520 L300 578 L460 500 L620 584 L780 516 L980 588 L1180 520 L1440 592 L1440 900 L0 900 Z"
        fill="var(--mtn-mid)"
        opacity="0.85"
      />
      {/* front range */}
      <path
        d="M0 704 L200 612 L380 694 L560 602 L760 704 L940 622 L1160 708 L1360 632 L1440 682 L1440 900 L0 900 Z"
        fill="var(--mtn-front)"
      />
      {/* snow line highlight */}
      <path
        d="M0 704 L200 612 L380 694 L560 602 L760 704 L940 622 L1160 708 L1360 632 L1440 682"
        fill="none"
        stroke="var(--mtn-snow)"
        strokeOpacity="0.22"
        strokeWidth="3"
      />
      {/* snow caps */}
      <path d="M560 602 L582 628 L566 622 L560 630 L554 623 L540 632 Z" fill="var(--mtn-snow)" opacity="0.9" />
      <path d="M940 622 L960 646 L946 640 L940 648 L933 641 L921 650 Z" fill="var(--mtn-snow)" opacity="0.85" />
    </svg>
  );
}
