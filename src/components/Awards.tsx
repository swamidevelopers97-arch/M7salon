import { CERTIFICATE_SLOTS } from "../data";
import { Reveal } from "../lib/reveal";
import { MediaTile, SectionHead } from "./ui";

export function Certificates() {
  return (
    <section id="certificates" className="relative bg-ivory py-24 sm:py-32">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <Reveal>
          <SectionHead
            index="04"
            kicker="Certificates & Achievements"
            title={
              <>
                Recognition, shown
                <span className="italic text-gold-deep"> exactly as earned</span>.
              </>
            }
            intro="Certificates, awards and recognitions of the M7 team."
          />
        </Reveal>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATE_SLOTS.map((slot, i) => (
            <Reveal key={slot.id} delay={i * 110}>
              <figure className="border border-gold/35 bg-ivory-2/50 p-3">
                <MediaTile
                  src={slot.src}
                  alt={`${slot.label} — M7 Salon & Academy`}
                  label={slot.label}
                  className="aspect-[3/4]"
                />
                <figcaption className="px-2 pb-2 pt-5">
                  <span className="text-[10px] uppercase tracking-[0.26em] text-gold-deep">
                    {slot.label}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
