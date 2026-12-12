import { BUSINESS, REVIEW_QUOTES } from "../data";
import { GoldRule, Reveal } from "../lib/reveal";
import { MediaTile, SectionHead } from "./ui";

export function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-ivory py-24 sm:py-32">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-20">
          {/* media composition — original M7 photography drops into these frames */}
          <div className="relative lg:col-span-5">
            <Reveal>
              <MediaTile
                src="images/about-01.jpg"
                alt="Inside the M7 Salon & Academy studio"
                label="Inside M7"
                className="aspect-[4/5]"
              />
            </Reveal>

            <Reveal delay={140} className="relative -mt-24 ml-auto w-[58%] sm:-mt-28">
              <div className="border-[6px] border-ivory">
                <MediaTile
                  src="images/about-02.jpg"
                  alt="M7 Salon & Academy at Bombay Heights, Kaman Beed Bypass Road"
                  label="The Studio"
                  className="aspect-[4/3]"
                  compact
                />
              </div>
            </Reveal>

            <Reveal delay={220} className="mt-8">
              <div className="flex items-center gap-6 border border-ink/12 bg-ivory-2/60 px-7 py-6">
                <span className="num font-display text-[3.25rem] font-light leading-none text-gold-deep">
                  5.0
                </span>
                <div>
                  <span aria-hidden="true" className="block text-[12px] tracking-[0.32em] text-gold-deep">
                    ★★★★★
                  </span>
                  <p className="num mt-2 text-[10px] uppercase tracking-[0.24em] text-stone">
                    Rated on Google by {BUSINESS.reviewCount} guests
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* editorial column */}
          <div className="lg:col-span-7 lg:pt-6">
            <Reveal>
              <SectionHead
                index="01"
                kicker="About M7 Salon & Academy"
                title={
                  <>
                    A new address for style,
                    <span className="italic text-gold-deep"> beauty &amp; confidence</span>.
                  </>
                }
              />
            </Reveal>

            <Reveal delay={100} className="mt-9">
              <div className="grid gap-8 sm:grid-cols-2">
                <p className="text-[15px] font-light leading-[1.95] text-stone">
                  M7 Salon &amp; Academy is a destination for premium hair &amp; beauty services in
                  Chhatrapati Sambhajinagar — a salon and an academy under one roof, on the Kaman Beed
                  Bypass Road in front of Renuka Mata Mandir.
                </p>
                <p className="text-[15px] font-light leading-[1.95] text-stone">
                  Guests describe the experience in plain words: detailed work in haircutting and
                  colouring, staff who are friendly and polite, and a hygienic studio. That is the
                  standard the team holds, service after service.
                </p>
              </div>
            </Reveal>

            <Reveal delay={160} className="mt-9">
              <div className="border border-gold/35 px-7 py-6">
                <p className="eyebrow">A new beginning</p>
                <p className="mt-4 font-display text-[clamp(1.4rem,2.8vw,2.05rem)] font-light italic leading-[1.5] text-ink">
                  “A new beginning, a shared vision and a passion for excellence.”
                </p>
                <p className="mt-4 text-[10px] uppercase tracking-[0.28em] text-stone">
                  {BUSINESS.founders}
                </p>
              </div>
            </Reveal>

            <Reveal delay={220}>
              <GoldRule className="mt-12" />
              <div className="mt-10 grid grid-cols-2 gap-y-9 sm:grid-cols-4">
                {[
                  ["5.0", "Google rating"],
                  ["34", "Google reviews"],
                  ["Salon", "& Academy"],
                  ["Beed Bypass", "Sambhajinagar"],
                ].map(([value, label]) => (
                  <div key={label}>
                    <p className="num font-display text-[1.95rem] font-light leading-none text-ink">
                      {value}
                    </p>
                    <p className="mt-2.5 text-[9.5px] uppercase tracking-[0.28em] text-stone">
                      {label}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={280} className="mt-12">
              <figure className="border-l-2 border-gold/60 pl-7">
                <blockquote className="font-display text-[clamp(1.35rem,2.6vw,1.95rem)] font-light italic leading-[1.5] text-ink">
                  “{REVIEW_QUOTES[2].text}”
                </blockquote>
                <figcaption className="mt-4 text-[9.5px] uppercase tracking-[0.28em] text-stone">
                  {REVIEW_QUOTES[2].source} · Google Business Profile
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
