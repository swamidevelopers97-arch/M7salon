import { useEffect, useState } from "react";
import { BUSINESS, WORK_SLOTS } from "../data";
import { Reveal } from "../lib/reveal";
import { BtnLink, MediaTile, SectionHead } from "./ui";

export function Work() {
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <section id="work" className="relative overflow-hidden bg-ink py-24 text-ivory sm:py-32">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-10">
          <Reveal>
            <SectionHead
              index="03"
              kicker="Our Work"
              title={
                <>
                  Haircuts, colour and
                  <span className="italic text-gold-light"> transformations</span>.
                </>
              }
              tone="dark"
              intro="Haircuts, colour, styling and the atmosphere of the studio."
            />
          </Reveal>
          <Reveal delay={120}>
            <BtnLink href={BUSINESS.instagram} variant="outlineLight" external>
              @{BUSINESS.instagramHandle}
            </BtnLink>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {WORK_SLOTS.map((slot, i) => (
            <Reveal
              key={slot.id}
              delay={(i % 3) * 100}
              className={i === 0 ? "col-span-2 lg:col-span-2 lg:row-span-2" : ""}
            >
              <button
                type="button"
                onClick={() => setOpen(i)}
                className={`group relative block w-full overflow-hidden ${
                  i === 0 ? "aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[520px]" : "aspect-square"
                }`}
                aria-label={`View ${slot.label} larger`}
              >
                <MediaTile
                  src={slot.src}
                  alt={`${slot.label} at M7 Salon & Academy`}
                  label={slot.label}
                  className="absolute inset-0 h-full w-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-95" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-left">
                  <span className="border border-ivory/35 px-3 py-1.5 text-[8.5px] uppercase tracking-[0.26em] text-ivory/90">
                    {slot.label}
                  </span>
                  <p className="mt-3 text-[12px] font-light leading-snug text-ivory/85">
                    Tap to view larger
                  </p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* lightbox */}
      {open !== null && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/92 px-4 py-10 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={WORK_SLOTS[open].label}
          onClick={() => setOpen(null)}
        >
          <div
            className="relative w-full max-w-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <MediaTile
              src={WORK_SLOTS[open].src}
              alt={`${WORK_SLOTS[open].label} at M7 Salon & Academy`}
              label={WORK_SLOTS[open].label}
              className="aspect-[4/3] w-full"
            />
            <div className="mt-5 flex items-center justify-between gap-6">
              <div>
                <p className="text-[10px] uppercase tracking-[0.28em] text-gold-light">
                  {WORK_SLOTS[open].label}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(null)}
                className="border border-ivory/25 px-6 py-3 text-[10px] uppercase tracking-[0.24em] text-ivory transition-colors hover:border-gold hover:text-gold-light"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
