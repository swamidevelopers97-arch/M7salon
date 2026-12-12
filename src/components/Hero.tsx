import { useState } from "react";
import { BUSINESS, HERO_VIDEO } from "../data";
import { BtnLink, Monogram } from "./ui";

export function Hero() {
  const [videoReady, setVideoReady] = useState(false);

  return (
    <section id="top" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink">
      {/* designed hero surface — visible until the original M7 reel is supplied */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(115%_90%_at_72%_18%,rgba(194,160,106,0.26),transparent_60%),linear-gradient(155deg,#1b1610_0%,#0c0b0a_55%,#241c15_100%)]" />
        <svg
          aria-hidden="true"
          className="absolute inset-0 h-full w-full opacity-[0.14]"
          preserveAspectRatio="none"
          viewBox="0 0 100 100"
        >
          <defs>
            <pattern id="m7hero" width="7" height="7" patternUnits="userSpaceOnUse">
              <path d="M7 0H0V7" fill="none" stroke="#E4CFA8" strokeWidth="0.11" />
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#m7hero)" />
        </svg>
        <Monogram className="absolute right-[-6%] top-[12%] h-[62vh] w-[62vh] text-gold/[0.12]" />
      </div>

      {/* ORIGINAL M7 BACKGROUND REEL — drop the exported MP4 at videos/m7-hero.mp4.
          Until the file exists this layer stays invisible and the designed surface above shows. */}
      <video
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
          videoReady ? "opacity-100" : "opacity-0"
        }`}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        onLoadedData={() => setVideoReady(true)}
        onError={() => setVideoReady(false)}
        aria-hidden="true"
      >
        <source src={HERO_VIDEO.src} type="video/mp4" />
      </video>

      {/* premium overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/72 to-ink/25" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-ink/55" />

      <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-1 flex-col justify-end px-5 pb-14 pt-32 sm:px-8 sm:pb-16 lg:pb-20 lg:pt-40">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <p className="text-[10px] uppercase tracking-[0.38em] text-gold-light">
            Chhatrapati Sambhajinagar · Beed Bypass Road
          </p>
          <span className="hidden h-px w-12 bg-gold/50 sm:block" />
          <p className="deva text-[15px] text-sand">{BUSINESS.nameDevanagari}</p>
        </div>

        <h1 className="mt-8 max-w-[17ch]">
          <span className="display-tight block font-display text-[clamp(3.05rem,8.6vw,7.25rem)] font-light text-ivory">
            Your Beauty. Our Passion.
            <span className="italic text-gold-light"> Our Signature.</span>
          </span>
        </h1>

        <p className="mt-8 max-w-[52ch] text-[15px] font-light leading-[1.9] text-sand sm:text-[16px]">
          Welcome to M7 Salon &amp; Academy — a new address for style, beauty &amp; confidence in
          Chhatrapati Sambhajinagar. Premium hair &amp; beauty services, delivered with detail, care
          and a standard our guests write home about.
        </p>

        <p className="mt-5 text-[11px] uppercase tracking-[0.28em] text-gold-light/90">
          {BUSINESS.founders}
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <BtnLink href={BUSINESS.whatsapp} variant="gold" external>
            Book Appointment
          </BtnLink>
          <BtnLink href="#services" variant="outlineLight">
            Explore Services
          </BtnLink>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-5 border-t border-ivory/15 pt-8">
          <div className="flex items-center gap-4">
            <span className="num font-display text-[2.55rem] font-light leading-none text-gold-light">
              5.0
            </span>
            <div>
              <span aria-hidden="true" className="block text-[13px] tracking-[0.34em] text-gold">
                ★★★★★
              </span>
              <span className="num mt-1.5 block text-[10px] uppercase tracking-[0.24em] text-sand">
                {BUSINESS.reviewCount} Google reviews
              </span>
            </div>
          </div>

          <span className="hidden h-10 w-px bg-ivory/15 sm:block" />

          <p className="text-[10.5px] uppercase tracking-[0.24em] text-sand">
            {BUSINESS.category} · {BUSINESS.hoursNote}
          </p>

          <a
            href={HERO_VIDEO.sourceUrl}
            target="_blank"
            rel="noreferrer"
            className="link-underline text-[10.5px] uppercase tracking-[0.24em] text-sand"
          >
            {HERO_VIDEO.sourceLabel}
          </a>
        </div>
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1280px] items-center gap-4 px-5 pb-8 sm:px-8">
        <span className="h-px w-10 bg-gold/60" />
        <span className="text-[9.5px] uppercase tracking-[0.32em] text-sand/80">Scroll</span>
      </div>
    </section>
  );
}
