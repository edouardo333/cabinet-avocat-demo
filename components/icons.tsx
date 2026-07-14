export type IconProps = {
  className?: string;
  size?: number;
};

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function IconHeart({ className, size = 24 }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} {...base} aria-hidden="true">
      <path d="M12 20.2s-7.2-4.4-9.6-9.1C1 8.3 2 4.9 5.3 4.1c2-.5 3.9.3 5 2 1.1-1.7 3-2.5 5-2 3.3.8 4.3 4.2 2.9 7C19.2 15.8 12 20.2 12 20.2Z" />
    </svg>
  );
}

export function IconLock({ className, size = 24 }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} {...base} aria-hidden="true">
      <rect x="5" y="11" width="14" height="9" rx="1.2" />
      <path d="M8 11V7.5a4 4 0 0 1 8 0V11" />
      <path d="M12 14.8v2.2" />
    </svg>
  );
}

export function IconCompass({ className, size = 24 }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} {...base} aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" />
      <path d="M14.8 9.2 13 13l-3.8 1.8L11 11l3.8-1.8Z" />
    </svg>
  );
}

export function IconMapPin({ className, size = 24 }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} {...base} aria-hidden="true">
      <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.3" />
    </svg>
  );
}

export function IconEar({ className, size = 24 }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} {...base} aria-hidden="true">
      <path d="M8 18c-2.2-1-4-3.3-4-6.5A6.5 6.5 0 0 1 17 10c0 2.4-1.6 3.3-1.6 5.1 0 1.4 1.1 1.9 1.1 3.2 0 1.3-1.1 2.2-2.4 2.2-1.6 0-2.6-1.1-2.9-2.2" />
      <path d="M9 12a2.6 2.6 0 0 1 5 1c0 1.4-1.1 1.7-1.1 3" />
    </svg>
  );
}

export function IconChat({ className, size = 24 }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} {...base} aria-hidden="true">
      <path d="M4 5.5h16v11H9.5L5 20v-3.5H4v-11Z" />
    </svg>
  );
}

export function IconScale({ className, size = 24 }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} {...base} aria-hidden="true">
      <path d="M12 3v17" />
      <path d="M6 21h12" />
      <path d="M12 6 5 8l3.2 6.6a3.6 3.6 0 0 0 3.6 0L12 8" />
      <path d="M12 6l7 2-3.2 6.6a3.6 3.6 0 0 1-3.6 0L12 8" />
    </svg>
  );
}

export function IconQuote({ className, size = 24 }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} fill="currentColor" aria-hidden="true">
      <path d="M9.5 6.5c-3 1.4-4.7 3.8-4.7 6.7 0 2.3 1.5 3.9 3.5 3.9 1.8 0 3.1-1.3 3.1-3 0-1.6-1.1-2.8-2.6-2.9.3-1.6 1.6-3.1 3.4-3.9L9.5 6.5Zm9 0c-3 1.4-4.7 3.8-4.7 6.7 0 2.3 1.5 3.9 3.5 3.9 1.8 0 3.1-1.3 3.1-3 0-1.6-1.1-2.8-2.6-2.9.3-1.6 1.6-3.1 3.4-3.9l-2.7-3.7Z" />
    </svg>
  );
}

export function IconPhone({ className, size = 24 }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} {...base} aria-hidden="true">
      <path d="M6.5 4h3l1.5 4-2 1.5a11 11 0 0 0 5.5 5.5l1.5-2 4 1.5v3a1.5 1.5 0 0 1-1.6 1.5A16 16 0 0 1 5 5.6 1.5 1.5 0 0 1 6.5 4Z" />
    </svg>
  );
}

export function IconMail({ className, size = 24 }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} {...base} aria-hidden="true">
      <rect x="3.5" y="5.5" width="17" height="13" rx="1.2" />
      <path d="m4.5 6.5 7.5 6 7.5-6" />
    </svg>
  );
}

export function IconClock({ className, size = 24 }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} {...base} aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </svg>
  );
}

export function IconArrowRight({ className, size = 24 }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} {...base} aria-hidden="true">
      <path d="M4.5 12h15" />
      <path d="M13 6.5 18.5 12 13 17.5" />
    </svg>
  );
}

export function IconMenu({ className, size = 24 }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} {...base} aria-hidden="true">
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </svg>
  );
}

export function IconClose({ className, size = 24 }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} {...base} aria-hidden="true">
      <path d="m5 5 14 14" />
      <path d="m19 5-14 14" />
    </svg>
  );
}

export function IconStar({ className, size = 24 }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 3.2 14.5 9l6.3.5-4.8 4.1 1.5 6.1L12 16.6 6.5 19.7 8 13.6 3.2 9.5 9.5 9 12 3.2Z" />
    </svg>
  );
}

export function IconMediation({ className, size = 24 }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} {...base} aria-hidden="true">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z" />
    </svg>
  );
}

export function IconJusticeScale({ className, size = 24 }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} {...base} aria-hidden="true">
      <circle cx="12" cy="4.3" r="0.9" />
      <path d="M12 5.2V19" />
      <path d="M5 7.4h14" />
      <path d="M8.2 19h7.6" />
      <path d="M5 7.4v5.2" />
      <path d="M19 7.4v5.2" />
      <path d="M1.8 12.6a3.2 3.2 0 0 0 6.4 0" />
      <path d="M15.8 12.6a3.2 3.2 0 0 0 6.4 0" />
    </svg>
  );
}

export function IconEarPremium({ className, size = 24 }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} {...base} aria-hidden="true">
      <path d="M7.6 17c-2.4-1-4.1-3.4-4.1-6.3A6.5 6.5 0 0 1 16.9 10c0 2-1.1 2.9-1.8 3.9-.6.8-.9 1.4-.9 2.3 0 1.2.9 1.8.9 2.8 0 1.3-1.1 2.2-2.4 2.2-1.4 0-2.3-.9-2.6-1.9" />
      <path d="M9 11.3a3 3 0 0 1 5.7-1.3" />
    </svg>
  );
}

export function IconChatPremium({ className, size = 24 }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} {...base} aria-hidden="true">
      <rect x="4" y="5" width="16" height="11" rx="3" />
      <path d="M9 16v3l4-3" />
    </svg>
  );
}

export function IconLockPremium({ className, size = 24 }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} {...base} aria-hidden="true">
      <rect x="6.5" y="11" width="11" height="8.5" rx="1.6" />
      <path d="M8.7 11V8a3.3 3.3 0 0 1 6.6 0v3" />
      <path d="M12 14.3v1.9" />
    </svg>
  );
}

export function IconCompassPremium({ className, size = 24 }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} {...base} aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 6.2 13.6 12 12 17.8 10.4 12Z" />
      <circle cx="12" cy="12" r="0.8" />
    </svg>
  );
}

export function IconMapPinPremium({ className, size = 24 }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} {...base} aria-hidden="true">
      <path d="M12 20.6c-.3-.3-6.8-6.5-6.8-11.3a6.8 6.8 0 0 1 13.6 0c0 4.8-6.5 11-6.8 11.3Z" />
      <circle cx="12" cy="9.3" r="2.2" />
    </svg>
  );
}

export function IconAnalysis({ className, size = 24 }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} {...base} aria-hidden="true">
      <rect x="4" y="3.3" width="11" height="14" rx="1.2" />
      <path d="M6.6 7.3h5.8M6.6 9.8h5.8M6.6 12.3h3.4" />
      <circle cx="15.8" cy="15.8" r="3.5" />
      <path d="m18.3 18.3 2.6 2.6" />
    </svg>
  );
}

export function IconOptions({ className, size = 24 }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} {...base} aria-hidden="true">
      <path d="M12 17.3v-4.6M12 12.7 7.4 8.1M12 12.7l4.6-4.6" />
      <circle cx="12" cy="18.7" r="1.3" />
      <circle cx="12" cy="12" r="1.3" />
      <circle cx="6.5" cy="6.5" r="1.3" />
      <circle cx="17.5" cy="6.5" r="1.3" />
    </svg>
  );
}

export function IconGuidedSupport({ className, size = 24 }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} {...base} aria-hidden="true">
      <path d="M12 3.4 18.6 6v5.1c0 4.8-2.8 8-6.6 8.6-3.8-.6-6.6-3.8-6.6-8.6V6Z" />
      <path d="m9 11.9 2.2 2.2 3.8-4.2" />
    </svg>
  );
}

export function IconRoute({ className, size = 24 }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} {...base} aria-hidden="true">
      <circle cx="6" cy="6" r="2" />
      <circle cx="18" cy="18" r="2" />
      <path d="M6 8v3a4 4 0 0 0 4 4h4a4 4 0 0 1 4 4v-1" />
    </svg>
  );
}
