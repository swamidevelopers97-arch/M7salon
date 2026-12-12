import { useEffect, useState } from "react";
import { PROFESSIONAL_BRANDS } from "../data";
import { BrandMark } from "./BrandMarks";

export function Partners() {
  const brands = PROFESSIONAL_BRANDS;
  const [perView, setPerView] = useState(3);
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      setPerView(w < 680 ? 1 : w < 1040 ? 2 : 3);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setAnimate(true);
      setIndex((i) => i + 1);
    }, 3400);
    return () => window.clearInterval(id);
  }, [paused]);

  useEffect(() => {
    if (index < brands.length) return;
    const t = window.setTimeout(() => {
      setAnimate(false);
      setIndex(0);
    }, 720);
    return () => window.clearTimeout(t);
  }, [index, brands.length]);

  const loop = [...brands, ...brands];
  const active = index % brands.length;

  const step = (dir: number) => {
    setAnimate(true);
    setIndex((i) => {
      const current = i % brands.length;
      return (current + dir + brands.length) % brands.length;
    });
  };

  return (
    <section id="partners" className="relative overflow-hidden bg-[#efe8dc] py-20 sm:py-24">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <div className="text-center">
          <h2 className="font-sans text-[clamp(1.55rem,3.4vw,2.15rem)] font-semibold tracking-[0.18em] text-ink">
            PROFESSIONAL BRANDS
          </h2>
          <span className="mx-auto mt-3 block h-px w-16 bg-ink/80" />
        </div>

        <div
          className="relative mt-12"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous brands"
            className="absolute left-1 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center text-[28px] font-light text-ink/70 transition-colors hover:text-ink sm:left-2"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next brands"
            className="absolute right-1 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center text-[28px] font-light text-ink/70 transition-colors hover:text-ink sm:right-2"
          >
            ›
          </button>

          <div className="overflow-hidden px-10 sm:px-12">
            <div
              className="flex"
              style={{
                width: `${(loop.length / perView) * 100}%`,
                transform: `translateX(-${(index * 100) / loop.length}%)`,
                transition: animate ? "transform 700ms cubic-bezier(0.22, 1, 0.36, 1)" : "none",
              }}
            >
              {loop.map((brand, i) => (
                <div
                  key={`${brand.id}-${i}`}
                  style={{ width: `${100 / loop.length}%` }}
                  className="px-2.5 sm:px-3.5"
                >
                  <div className="flex h-[148px] items-center justify-center bg-white shadow-[0_10px_30px_rgba(22,18,14,0.06)] transition-transform duration-500 hover:-translate-y-1 sm:h-[168px]">
                    <BrandMark id={brand.id} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 flex items-center justify-center gap-2.5">
            {brands.map((brand, i) => (
              <button
                key={brand.id}
                type="button"
                aria-label={`Show ${brand.name}`}
                aria-current={i === active}
                onClick={() => {
                  setAnimate(true);
                  setIndex(i);
                }}
                className={`h-2 w-2 rounded-full transition-colors ${
                  i === active ? "bg-ink" : "bg-ink/20 hover:bg-ink/40"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
