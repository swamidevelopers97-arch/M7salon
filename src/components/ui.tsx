import { useState, type ReactNode } from "react";

/** Hand-drawn M7 monogram — hairline lozenge in a circle, set in the display serif. */
export function Monogram({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
      <circle cx="40" cy="40" r="38" stroke="currentColor" strokeWidth="1" opacity="0.5" />
      <path d="M40 13 L67 40 L40 67 L13 40 Z" stroke="currentColor" strokeWidth="0.8" opacity="0.32" />
      <path d="M40 22 L58 40 L40 58 L22 40 Z" stroke="currentColor" strokeWidth="0.6" opacity="0.2" />
      <text
        x="40"
        y="41"
        textAnchor="middle"
        dominantBaseline="middle"
        fontFamily='"Cormorant Garamond", serif'
        fontSize="29"
        fontWeight="500"
        letterSpacing="0.5"
        fill="currentColor"
      >
        M7
      </text>
    </svg>
  );
}

export function SectionHead({
  index,
  kicker,
  title,
  intro,
  tone = "light",
}: {
  index: string;
  kicker: string;
  title: ReactNode;
  intro?: string;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-4">
        <span className={`num text-[11px] tracking-[0.32em] ${dark ? "text-gold" : "text-gold-deep"}`}>
          {index}
        </span>
        <span className={`h-px w-10 ${dark ? "bg-gold/50" : "bg-gold-deep/45"}`} />
        <p className={`eyebrow ${dark ? "text-gold-light" : ""}`}>{kicker}</p>
      </div>

      <h2
        className={`display-tight mt-6 font-display text-[clamp(2.35rem,5.4vw,4.25rem)] font-light ${
          dark ? "text-ivory" : "text-ink"
        }`}
      >
        {title}
      </h2>

      {intro && (
        <p
          className={`mt-6 max-w-[54ch] text-[15px] font-light leading-[1.85] ${
            dark ? "text-sand" : "text-stone"
          }`}
        >
          {intro}
        </p>
      )}
    </div>
  );
}

export function BtnLink({
  href,
  children,
  variant = "gold",
  className = "",
  external = false,
}: {
  href: string;
  children: ReactNode;
  variant?: "gold" | "outlineLight" | "outlineDark";
  className?: string;
  external?: boolean;
}) {
  const styles: Record<string, string> = {
    gold: "bg-gold text-ink hover:bg-gold-light border border-gold hover:border-gold-light",
    outlineLight:
      "border border-ivory/35 text-ivory hover:border-gold hover:text-gold-light bg-transparent",
    outlineDark:
      "border border-ink/20 text-ink hover:border-gold-deep hover:text-gold-deep bg-transparent",
  };
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className={`group inline-flex items-center justify-center gap-3 px-8 py-4 text-[11px] font-medium uppercase tracking-[0.24em] transition-colors duration-300 ${styles[variant]} ${className}`}
    >
      {children}
    </a>
  );
}

export function PlaceholderSurface({ label, compact = false }: { label: string; compact?: boolean }) {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(120%_95%_at_22%_8%,rgba(194,160,106,0.22),transparent_62%),linear-gradient(158deg,#1b1610_0%,#0c0b0a_58%,#241c15_100%)]" />
      <svg
        aria-hidden="true"
        className="absolute inset-0 h-full w-full opacity-[0.16]"
        preserveAspectRatio="none"
        viewBox="0 0 100 100"
      >
        <defs>
          <pattern id="m7hair" width="9" height="9" patternUnits="userSpaceOnUse">
            <path d="M9 0H0V9" fill="none" stroke="#E4CFA8" strokeWidth="0.13" />
          </pattern>
        </defs>
        <rect width="100" height="100" fill="url(#m7hair)" />
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 text-center">
        <Monogram className={compact ? "h-12 w-12 text-gold/45" : "h-16 w-16 text-gold/45"} />
        <p className="text-[8.5px] uppercase tracking-[0.32em] text-gold-light/85">{label}</p>
      </div>
    </div>
  );
}

export function MediaTile({
  src,
  alt,
  label,
  className = "",
  compact = false,
}: {
  src: string;
  alt: string;
  label: string;
  className?: string;
  compact?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={`relative overflow-hidden border border-gold/20 bg-ink ${className}`}>
      <PlaceholderSurface label={label} compact={compact} />
      {!failed && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
    </div>
  );
}
