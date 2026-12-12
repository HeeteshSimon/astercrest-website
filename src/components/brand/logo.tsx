import { cn } from "@/lib/utils";

/** AsterCrest mark: a crest (peak) crowned by a four-point star (aster). */
export function LogoMark({ className, title }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className={cn("size-8", className)}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <defs>
        <linearGradient id="ac-crest" x1="6" y1="36" x2="34" y2="6" gradientUnits="userSpaceOnUse">
          <stop stopColor="#A78BFA" />
          <stop offset="1" stopColor="#55D6BE" />
        </linearGradient>
      </defs>
      <rect x="0.5" y="0.5" width="39" height="39" rx="11" fill="#101626" stroke="rgba(148,163,184,0.18)" />
      <path
        d="M8.5 31 L20 13.5 L31.5 31"
        stroke="url(#ac-crest)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M13.6 24.2 H26.4" stroke="url(#ac-crest)" strokeWidth="2.2" strokeLinecap="round" opacity="0.55" />
      <path
        d="M20 4.5 C20.6 7.6 21.4 8.4 24.5 9 C21.4 9.6 20.6 10.4 20 13.5 C19.4 10.4 18.6 9.6 15.5 9 C18.6 8.4 19.4 7.6 20 4.5 Z"
        fill="#F8FAFC"
      />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark />
      <span className="font-display text-[1.0625rem] font-semibold tracking-tight text-text-100">
        Aster<span className="text-text-400">Crest</span>
      </span>
    </span>
  );
}
