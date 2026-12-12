import { ACADEMY, BUSINESS } from "../data";
import { Reveal } from "../lib/reveal";
import { BtnLink, MediaTile, SectionHead } from "./ui";

export function Academy() {
  return (
    <section id="academy" className="relative overflow-hidden bg-ink py-24 text-ivory sm:py-32">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <Reveal>
              <SectionHead
                index="06"
                kicker="M7 Academy"
                title={
                  <>
                    A salon,
                    <span className="italic text-gold-light"> and an academy</span>.
                  </>
                }
                tone="dark"
                intro={ACADEMY.body}
              />
            </Reveal>

            <Reveal delay={120} className="mt-10 flex flex-wrap gap-4">
              <BtnLink href={BUSINESS.whatsapp} variant="gold" external>
                Enquire about admissions
              </BtnLink>
              <BtnLink href={BUSINESS.phoneHref} variant="outlineLight">
                Call the studio
              </BtnLink>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal>
              <MediaTile
                src="images/academy-01.jpg"
                alt="Training at the M7 Academy"
                label="M7 Academy"
                className="aspect-[16/10]"
              />
            </Reveal>

            <div className="mt-12">
              {[
                ["01", "Salon floor", "The academy sits inside a working salon, so training is shaped by real guests, real hair and real standards."],
                ["02", "Hair craft", "Cutting and colouring are the services M7's own guests praise most — the same work the academy is built around."],
                ["03", "Admissions", "Ask the studio about courses, batches and certification. The team will walk you through what is available."],
              ].map(([n, title, text], i) => (
                <Reveal key={n} delay={i * 110}>
                  <div className="flex flex-col gap-5 border-t border-ivory/12 py-8 transition-colors hover:border-gold/50 sm:flex-row sm:gap-10">
                    <span className="num shrink-0 text-[10px] tracking-[0.3em] text-gold">{n}</span>
                    <div>
                      <h3 className="font-display text-[1.65rem] font-light leading-tight text-ivory">
                        {title}
                      </h3>
                      <p className="mt-3 max-w-[52ch] text-[14px] font-light leading-[1.9] text-sand">
                        {text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
              <div className="border-t border-ivory/12" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
