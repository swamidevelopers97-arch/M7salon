import { BUSINESS, SERVICES } from "../data";

const enquire = (title: string) =>
  `https://wa.me/917887777409?text=${encodeURIComponent(
    `Hello M7 Salon & Academy, I would like to enquire about ${title}.`,
  )}`;

export function Services() {
  return (
    <section id="services" className="bg-ink py-16 sm:py-24">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-8">
        <div className="relative">
          <div className="relative z-10 flex justify-center">
            <h2 className="bg-gradient-to-r from-gold-light via-ivory to-gold-light px-8 py-2.5 text-center text-[clamp(1.35rem,3vw,1.85rem)] font-semibold tracking-[0.22em] text-ink">
              OUR SERVICES
              <span className="mx-auto mt-1.5 block h-px w-full bg-ink/70" />
            </h2>
          </div>

          <div className="relative -mt-5 rounded-[28px] bg-[#12382f] px-5 pb-10 pt-14 sm:px-8 sm:pb-12 sm:pt-16 lg:px-10">
            <div className="grid gap-10 md:grid-cols-3">
              {SERVICES.map((service, i) => (
                <article key={service.id} className="flex flex-col">
                  <div className="overflow-hidden rounded-2xl">
                    <img
                      src={`images/service-${String(i + 1).padStart(2, "0")}.jpg`}
                      alt={service.title}
                      className="aspect-[4/5] w-full object-cover"
                      loading="lazy"
                    />
                  </div>

                  <h3 className="mt-6 font-sans text-[1.65rem] font-semibold leading-tight text-ivory">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-[15px] font-light leading-[1.7] text-ivory/90">
                    {service.description}
                  </p>

                  <a
                    href={enquire(service.title)}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex w-fit text-[11px] font-medium uppercase tracking-[0.2em] text-gold-light underline decoration-gold/50 underline-offset-4 transition-colors hover:text-ivory"
                  >
                    Enquire
                  </a>
                </article>
              ))}
            </div>

            <div className="mt-10 flex justify-center">
              <a
                href={BUSINESS.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="bg-gold px-8 py-3.5 text-[11px] font-medium uppercase tracking-[0.22em] text-ink transition-colors hover:bg-gold-light"
              >
                Book Appointment
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
