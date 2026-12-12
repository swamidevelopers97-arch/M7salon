import { useEffect, useState } from "react";
import { BUSINESS, NAV_LINKS } from "../data";
import { Monogram } from "./ui";

function useScrolled(threshold = 40) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  return scrolled;
}

export function Header() {
  const scrolled = useScrolled(60);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-ivory/95 shadow-[0_1px_0_rgba(12,11,10,0.10)] backdrop-blur-md"
            : "bg-gradient-to-b from-ink/70 to-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-6 px-5 py-4 sm:px-8 lg:py-5">
          <a href="#top" className="flex items-center gap-3">
            <Monogram className={`h-10 w-10 transition-colors ${scrolled ? "text-gold-deep" : "text-gold"}`} />
            <span className="leading-none">
              <span
                className={`block font-display text-[19px] font-medium tracking-[0.14em] transition-colors ${
                  scrolled ? "text-ink" : "text-ivory"
                }`}
              >
                M7 SALON
              </span>
              <span
                className={`mt-1 block text-[8.5px] uppercase tracking-[0.36em] transition-colors ${
                  scrolled ? "text-stone" : "text-sand"
                }`}
              >
                &amp; Academy
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={`link-underline text-[10.5px] font-medium uppercase tracking-[0.24em] transition-colors ${
                  scrolled ? "text-ink/75 hover:text-gold-deep" : "text-ivory/85 hover:text-gold-light"
                }`}
              >
                {l.label}
              </a>
            ))}
            <a
              href={BUSINESS.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="bg-gold px-6 py-3.5 text-[10.5px] font-medium uppercase tracking-[0.24em] text-ink transition-colors hover:bg-gold-light"
            >
              Book Appointment
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className={`flex h-11 w-11 flex-col items-center justify-center gap-[6px] border lg:hidden ${
              scrolled ? "border-ink/15" : "border-ivory/30"
            }`}
          >
            <span className={`h-px w-5 ${scrolled ? "bg-ink" : "bg-ivory"}`} />
            <span className={`h-px w-5 ${scrolled ? "bg-ink" : "bg-ivory"}`} />
          </button>
        </div>
      </header>

      {/* mobile drawer */}
      <div
        className={`fixed inset-0 z-[60] bg-ink transition-opacity duration-400 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="flex h-full flex-col px-6 pb-10 pt-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 text-gold">
              <Monogram className="h-10 w-10" />
              <span className="font-display text-[19px] tracking-[0.14em] text-ivory">M7 SALON</span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="flex h-11 w-11 items-center justify-center border border-ivory/25 text-ivory"
            >
              <span className="text-xl leading-none">×</span>
            </button>
          </div>

          <nav className="mt-12 flex flex-1 flex-col gap-1">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="flex items-baseline gap-5 border-b border-ivory/10 py-4"
              >
                <span className="font-display text-[clamp(1.85rem,8vw,2.4rem)] font-light text-ivory">
                  {l.label}
                </span>
              </a>
            ))}
          </nav>

          <div className="mt-8 space-y-3">
            <a
              href={BUSINESS.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="block bg-gold px-6 py-4 text-center text-[11px] font-medium uppercase tracking-[0.24em] text-ink"
            >
              Book on WhatsApp
            </a>
            <a
              href={BUSINESS.phoneHref}
              className="num block border border-ivory/25 px-6 py-4 text-center text-[11px] uppercase tracking-[0.24em] text-ivory"
            >
              {BUSINESS.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

export function FloatingActions() {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3 sm:bottom-7 sm:right-7">
      <a
        href={BUSINESS.whatsapp}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with M7 Salon & Academy on WhatsApp"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1f8f4d] text-ivory shadow-[0_10px_28px_rgba(12,11,10,0.32)] transition-transform hover:scale-105"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.28-1.38a9.87 9.87 0 0 0 4.76 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 1.86c2.16 0 4.19.84 5.72 2.37a8.02 8.02 0 0 1 2.37 5.72c0 4.45-3.62 8.06-8.07 8.06a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.13.82.84-3.05-.2-.31a8.02 8.02 0 0 1-1.23-4.29c0-4.45 3.62-8.06 8.18-8.06Zm-2.5 4.05c-.18-.42-.38-.43-.56-.44h-.48c-.16 0-.43.06-.66.31-.22.25-.86.85-.86 2.06s.88 2.39 1 2.56c.13.17 1.72 2.76 4.27 3.76 2.12.83 2.55.67 3.01.62.46-.04 1.48-.61 1.69-1.2.21-.59.21-1.09.15-1.2-.06-.1-.22-.16-.46-.29-.25-.12-1.48-.73-1.7-.81-.23-.09-.39-.13-.56.12-.16.25-.64.81-.79.98-.14.16-.29.19-.54.06-.25-.12-1.05-.39-2-1.24-.74-.66-1.24-1.47-1.38-1.72-.15-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.13-.55-1.35-.77-1.85Z" />
        </svg>
      </a>
      <a
        href={BUSINESS.phoneHref}
        aria-label="Call M7 Salon & Academy"
        className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/50 bg-ink text-gold shadow-[0_10px_28px_rgba(12,11,10,0.28)] transition-transform hover:scale-105"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <path d="M6.5 3.5h3l1.5 4-2 1.5a12 12 0 0 0 6 6l1.5-2 4 1.5v3c0 1-.8 1.8-1.8 1.7C10.2 18.6 5.4 13.8 4.8 5.3c-.06-1 .72-1.8 1.7-1.8Z" strokeLinejoin="round" />
        </svg>
      </a>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="bg-ink text-ivory">
      <div className="mx-auto max-w-[1280px] px-5 pb-14 pt-20 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-4 text-gold">
              <Monogram className="h-14 w-14" />
              <div>
                <p className="font-display text-2xl font-medium tracking-[0.12em] text-ivory">
                  M7 SALON
                </p>
                <p className="mt-1 text-[9px] uppercase tracking-[0.34em] text-sand">&amp; Academy</p>
              </div>
            </div>
            <p className="deva mt-6 text-[1.1rem] text-sand">{BUSINESS.nameDevanagari}</p>
            <p className="mt-5 max-w-[38ch] text-[13px] font-light leading-[1.9] text-sand">
              A premium hair, colour, skin and grooming studio — and a working academy — on the Kaman
              Beed Bypass Road, Chhatrapati Sambhajinagar.
            </p>
            <a
              href={BUSINESS.instagram}
              target="_blank"
              rel="noreferrer"
              className="link-underline mt-7 inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.24em] text-gold-light"
            >
              @{BUSINESS.instagramHandle}
            </a>
          </div>

          <div className="lg:col-span-3">
            <p className="eyebrow text-gold-light">Navigate</p>
            <ul className="mt-6 space-y-3.5">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="link-underline text-[13px] font-light text-sand transition-colors hover:text-gold-light"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <p className="eyebrow text-gold-light">Visit us</p>
            <address className="mt-6 not-italic text-[13px] font-light leading-[1.95] text-sand">
              {BUSINESS.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>

            <div className="mt-7 space-y-3">
              <a
                href={BUSINESS.phoneHref}
                className="num block text-[15px] text-ivory transition-colors hover:text-gold-light"
              >
                {BUSINESS.phoneDisplay}
              </a>
              <p className="text-[12px] uppercase tracking-[0.22em] text-sand">{BUSINESS.hoursNote}</p>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={BUSINESS.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="bg-gold px-6 py-3.5 text-[10.5px] font-medium uppercase tracking-[0.24em] text-ink transition-colors hover:bg-gold-light"
              >
                Book Appointment
              </a>
              <a
                href={BUSINESS.mapsLink}
                target="_blank"
                rel="noreferrer"
                className="border border-ivory/25 px-6 py-3.5 text-[10.5px] font-medium uppercase tracking-[0.24em] text-ivory transition-colors hover:border-gold hover:text-gold-light"
              >
                Get Directions
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 h-px w-full bg-ivory/12" />

        <div className="mt-8 flex flex-col items-center gap-4 text-center">
          <p className="num text-[10.5px] uppercase tracking-[0.26em] text-sand">
            © {new Date().getFullYear()} {BUSINESS.name} · All rights reserved
          </p>
          <div className="flex items-center gap-3 text-gold/60">
            <span className="h-px w-8 bg-gold/40" />
            <span className="text-[9px] tracking-[0.36em]">✦</span>
            <span className="h-px w-8 bg-gold/40" />
          </div>
          <p className="text-[10px] uppercase tracking-[0.3em] text-sand/70">Website Developed by</p>
          <p className="font-display text-[1.35rem] font-medium tracking-[0.08em] text-gold-light">
            Swami Developers
          </p>
        </div>
      </div>
    </footer>
  );
}
