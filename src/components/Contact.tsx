import { useState, type FormEvent } from "react";
import { BUSINESS, SERVICES } from "../data";
import { Reveal } from "../lib/reveal";
import { SectionHead } from "./ui";

type Errors = { name?: string; phone?: string };

const inputBase =
  "w-full border-b border-ivory/20 bg-transparent px-0 py-4 text-[15px] font-light text-ivory placeholder:text-sand/50 transition-colors focus:border-gold focus:outline-none";

export function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", service: SERVICES[0].title, message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const update = (key: keyof typeof form, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const next: Errors = {};
    if (form.name.trim().length < 2) next.name = "Please enter your name.";
    const digits = form.phone.replace(/\D/g, "");
    if (digits.length < 10) next.phone = "Please enter a valid phone number.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const text = encodeURIComponent(
      `Hello M7 Salon & Academy,\n\nName: ${form.name.trim()}\nPhone: ${form.phone.trim()}\nService: ${form.service}\n${
        form.message.trim() ? `Message: ${form.message.trim()}\n` : ""
      }\nI would like to book an appointment.`,
    );
    window.open(`https://wa.me/917887777409?text=${text}`, "_blank", "noopener");
    setSent(true);
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-ink py-24 text-ivory sm:py-32">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <Reveal>
          <SectionHead
            index="09"
            kicker="Contact & Appointment"
            title={
              <>
                Reserve your chair at
                <span className="italic text-gold-light"> M7</span>.
              </>
            }
            tone="dark"
            intro="Send an enquiry and we will confirm your appointment on WhatsApp or by phone. Walk-ins are welcome, though weekends are best booked ahead."
          />
        </Reveal>

        <div className="mt-16 grid gap-16 lg:grid-cols-12 lg:gap-20">
          {/* enquiry form */}
          <div className="lg:col-span-7">
            <Reveal>
              {sent ? (
                <div className="border border-gold/35 px-8 py-12 text-center">
                  <p className="eyebrow text-gold-light">Enquiry sent</p>
                  <p className="mt-5 font-display text-[clamp(1.65rem,3.4vw,2.35rem)] font-light leading-tight">
                    Thank you, {form.name.split(" ")[0] || "there"}.
                  </p>
                  <p className="mx-auto mt-5 max-w-[46ch] text-[14px] font-light leading-[1.9] text-sand">
                    Your enquiry has been opened in WhatsApp for you to send. If the chat did not open,
                    call us directly on {BUSINESS.phoneDisplay}.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="mt-9 border border-ivory/25 px-7 py-3.5 text-[10px] uppercase tracking-[0.24em] text-ivory transition-colors hover:border-gold hover:text-gold-light"
                  >
                    Send another enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={onSubmit} noValidate>
                  <div className="grid gap-8 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="text-[9.5px] uppercase tracking-[0.28em] text-sand">
                        Your name
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        value={form.name}
                        onChange={(e) => update("name", e.target.value)}
                        placeholder="Full name"
                        className={inputBase}
                        aria-invalid={Boolean(errors.name)}
                      />
                      {errors.name && <p className="mt-2 text-[11px] text-gold-light">{errors.name}</p>}
                    </div>

                    <div>
                      <label htmlFor="phone" className="text-[9.5px] uppercase tracking-[0.28em] text-sand">
                        Phone number
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => update("phone", e.target.value)}
                        placeholder="+91"
                        className={`${inputBase} num`}
                        aria-invalid={Boolean(errors.phone)}
                      />
                      {errors.phone && <p className="mt-2 text-[11px] text-gold-light">{errors.phone}</p>}
                    </div>
                  </div>

                  <div className="mt-8">
                    <label htmlFor="service" className="text-[9.5px] uppercase tracking-[0.28em] text-sand">
                      Service required
                    </label>
                    <div className="relative">
                      <select
                        id="service"
                        name="service"
                        value={form.service}
                        onChange={(e) => update("service", e.target.value)}
                        className={`${inputBase} appearance-none pr-10`}
                      >
                        {SERVICES.map((s) => (
                          <option key={s.id} value={s.title} className="bg-ink text-ivory">
                            {s.title}
                          </option>
                        ))}
                        <option value="Something else" className="bg-ink text-ivory">
                          Something else
                        </option>
                      </select>
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-gold-light"
                      >
                        ▾
                      </span>
                    </div>
                  </div>

                  <div className="mt-8">
                    <label htmlFor="message" className="text-[9.5px] uppercase tracking-[0.28em] text-sand">
                      Message <span className="text-sand/50">(optional)</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={3}
                      value={form.message}
                      onChange={(e) => update("message", e.target.value)}
                      placeholder="Preferred date, time or stylist"
                      className={`${inputBase} resize-none`}
                    />
                  </div>

                  <div className="mt-10 flex flex-wrap items-center gap-6">
                    <button
                      type="submit"
                      className="bg-gold px-9 py-4 text-[11px] font-medium uppercase tracking-[0.24em] text-ink transition-colors hover:bg-gold-light"
                    >
                      Send enquiry on WhatsApp
                    </button>
                    <p className="text-[11px] font-light leading-relaxed text-sand">
                      or call{" "}
                      <a href={BUSINESS.phoneHref} className="num text-gold-light underline underline-offset-4">
                        {BUSINESS.phoneDisplay}
                      </a>
                    </p>
                  </div>
                </form>
              )}
            </Reveal>
          </div>

          {/* details + map */}
          <div className="lg:col-span-5">
            <Reveal delay={100}>
              <div className="space-y-8">
                <div>
                  <p className="eyebrow text-gold-light">Studio address</p>
                  <address className="mt-4 not-italic text-[14px] font-light leading-[1.95] text-sand">
                    {BUSINESS.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                  <p className="num mt-3 text-[10px] uppercase tracking-[0.24em] text-sand/70">
                    Plus code · {BUSINESS.plusCode}
                  </p>
                </div>

                <div className="h-px w-full bg-ivory/12" />

                <div className="space-y-4">
                  <a
                    href={BUSINESS.phoneHref}
                    className="flex items-center justify-between gap-5 border-b border-ivory/12 pb-4 transition-colors hover:text-gold-light"
                  >
                    <span className="text-[9.5px] uppercase tracking-[0.28em] text-sand">Phone</span>
                    <span className="num text-[15px]">{BUSINESS.phoneDisplay}</span>
                  </a>
                  <a
                    href={BUSINESS.whatsapp}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between gap-5 border-b border-ivory/12 pb-4 transition-colors hover:text-gold-light"
                  >
                    <span className="text-[9.5px] uppercase tracking-[0.28em] text-sand">WhatsApp</span>
                    <span className="text-[15px]">Book an appointment</span>
                  </a>
                  <a
                    href={BUSINESS.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between gap-5 border-b border-ivory/12 pb-4 transition-colors hover:text-gold-light"
                  >
                    <span className="text-[9.5px] uppercase tracking-[0.28em] text-sand">Instagram</span>
                    <span className="text-[15px]">@{BUSINESS.instagramHandle}</span>
                  </a>
                  <div className="flex items-start justify-between gap-5 border-b border-ivory/12 pb-4">
                    <span className="text-[9.5px] uppercase tracking-[0.28em] text-sand">Hours</span>
                    <span className="text-[15px]">{BUSINESS.hoursNote}</span>
                  </div>
                </div>

                <div className="relative overflow-hidden border border-ivory/12">
                  <iframe
                    title="Map showing M7 Salon & Academy, Bombay Heights, Kaman Beed Bypass Road, Chhatrapati Sambhajinagar"
                    src={BUSINESS.mapsEmbed}
                    className="h-[280px] w-full grayscale-[0.25]"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                  <a
                    href={BUSINESS.mapsLink}
                    target="_blank"
                    rel="noreferrer"
                    className="block border-t border-ivory/12 bg-ink px-5 py-4 text-center text-[10px] uppercase tracking-[0.24em] text-gold-light transition-colors hover:bg-ink-2"
                  >
                    Open in Google Maps →
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
