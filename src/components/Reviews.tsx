import { useEffect, useState } from "react";
import { BUSINESS, OWNER_REPLY, REVIEW_QUOTES, REVIEW_THEMES, REVIEWS } from "../data";
import { GoldRule, Reveal } from "../lib/reveal";
import { BtnLink, SectionHead } from "./ui";

function Stars({ className = "text-gold-deep" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`text-[13px] tracking-[0.34em] ${className}`}>
      ★★★★★
    </span>
  );
}

export function Reviews() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setActive((a) => (a + 1) % REVIEWS.length);
    }, 7500);
    return () => window.clearInterval(id);
  }, [paused]);

  return (
    <section id="reviews" className="relative bg-ivory py-24 sm:py-32">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-20">
          {/* rating plaque */}
          <div className="lg:col-span-4">
            <Reveal>
              <SectionHead index="07" kicker="Customer Reviews" title="Rated 5.0 on Google." />
            </Reveal>

            <Reveal delay={100} className="mt-10">
              <div className="border border-ink/12 bg-ivory-2/50 px-8 py-9">
                <div className="flex items-end gap-5">
                  <span className="num font-display text-[4.5rem] font-light leading-[0.8] text-gold-deep">
                    5.0
                  </span>
                  <div className="pb-1.5">
                    <Stars />
                    <p className="num mt-2 text-[10px] uppercase tracking-[0.24em] text-stone">
                      {BUSINESS.reviewCount} reviews
                    </p>
                  </div>
                </div>

                <GoldRule className="mt-8" />

                <div className="mt-8 space-y-3">
                  {[
                    ["5", 34],
                    ["4", 0],
                    ["3", 0],
                    ["2", 0],
                    ["1", 0],
                  ].map(([star, count]) => (
                    <div key={star as string} className="flex items-center gap-3">
                      <span className="num w-3 text-[11px] text-stone">{star}</span>
                      <span className="h-[3px] flex-1 bg-ink/10">
                        <span
                          className="block h-full bg-gold"
                          style={{ width: `${((count as number) / 34) * 100}%` }}
                        />
                      </span>
                      <span className="num w-6 text-right text-[11px] text-stone">{count as number}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={160} className="mt-10">
              <p className="eyebrow">What guests mention</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {REVIEW_THEMES.map((theme) => (
                  <span
                    key={theme}
                    className="border border-ink/15 px-3 py-1.5 text-[8.5px] uppercase tracking-[0.24em] text-stone"
                  >
                    {theme}
                  </span>
                ))}
              </div>
            </Reveal>

            <Reveal delay={200} className="mt-10 space-y-5">
              {REVIEW_QUOTES.map((quote) => (
                <p
                  key={quote.text}
                  className="border-l-2 border-gold/50 pl-5 font-display text-[1.05rem] font-light italic leading-relaxed text-ink/85"
                >
                  “{quote.text}”
                </p>
              ))}
            </Reveal>

            <Reveal delay={240} className="mt-10">
              <BtnLink href={BUSINESS.mapsLink} variant="outlineDark" external>
                Read all reviews on Google
              </BtnLink>
            </Reveal>
          </div>

          {/* testimonial slider */}
          <div className="lg:col-span-8">
            <div
              className="grid"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
            >
              {REVIEWS.map((review, i) => (
                <figure
                  key={review.name}
                  aria-hidden={i !== active}
                  className={`[grid-area:1/1] transition-opacity duration-700 ${
                    i === active ? "opacity-100" : "pointer-events-none opacity-0"
                  }`}
                >
                  <Stars />
                  <blockquote className="mt-7 font-display text-[clamp(1.55rem,3.2vw,2.35rem)] font-light leading-[1.55] text-ink">
                    “{review.text}”
                  </blockquote>

                  {review.translation && (
                    <p className="mt-6 max-w-[62ch] border-l border-ink/15 pl-5 text-[13px] font-light leading-[1.85] text-stone">
                      <span className="mr-2 text-[9px] uppercase tracking-[0.24em] text-gold-deep">
                        English
                      </span>
                      {review.translation}
                    </p>
                  )}

                  <div className="mt-7 flex flex-wrap gap-2">
                    {review.themes.map((theme) => (
                      <span
                        key={theme}
                        className="border border-ink/15 px-3 py-1.5 text-[8.5px] uppercase tracking-[0.24em] text-stone"
                      >
                        {theme}
                      </span>
                    ))}
                  </div>

                  <figcaption className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2">
                    <span
                      aria-hidden="true"
                      className="flex h-11 w-11 items-center justify-center rounded-full bg-ink font-display text-[16px] text-gold-light"
                    >
                      {review.name.trim().charAt(0).toUpperCase()}
                    </span>
                    <div>
                      <p className="text-[14px] text-ink">{review.name}</p>
                      <p className="mt-1 text-[9.5px] uppercase tracking-[0.24em] text-stone">
                        {review.meta} · {review.when}
                      </p>
                    </div>
                  </figcaption>

                  <div className="mt-8 border-l-2 border-gold/50 pl-6">
                    <p className="text-[9px] uppercase tracking-[0.28em] text-gold-deep">
                      Response from the owner
                    </p>
                    <p className="mt-2.5 max-w-[62ch] text-[13px] font-light leading-[1.85] text-stone">
                      {OWNER_REPLY}
                    </p>
                  </div>
                </figure>
              ))}
            </div>

            <div className="mt-12 flex items-center gap-5">
              <button
                type="button"
                onClick={() => setActive((a) => (a - 1 + REVIEWS.length) % REVIEWS.length)}
                aria-label="Previous review"
                className="flex h-11 w-11 items-center justify-center border border-ink/15 text-ink transition-colors hover:border-gold-deep hover:text-gold-deep"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => setActive((a) => (a + 1) % REVIEWS.length)}
                aria-label="Next review"
                className="flex h-11 w-11 items-center justify-center border border-ink/15 text-ink transition-colors hover:border-gold-deep hover:text-gold-deep"
              >
                →
              </button>

              <div className="ml-3 flex items-center gap-2.5">
                {REVIEWS.map((r, i) => (
                  <button
                    key={r.name}
                    type="button"
                    aria-label={`Show review ${i + 1}`}
                    aria-current={i === active}
                    onClick={() => setActive(i)}
                    className={`h-px transition-all duration-500 ${
                      i === active ? "w-12 bg-gold-deep" : "w-6 bg-ink/20 hover:bg-ink/40"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
