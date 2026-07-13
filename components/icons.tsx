export type IconProps = {
  className?: string;
  size?: number;
};

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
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

export function IconRoute({ className, size = 24 }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} {...base} aria-hidden="true">
      <circle cx="6" cy="6" r="2" />
      <circle cx="18" cy="18" r="2" />
      <path d="M6 8v3a4 4 0 0 0 4 4h4a4 4 0 0 1 4 4v-1" />
    </svg>
  );
}
