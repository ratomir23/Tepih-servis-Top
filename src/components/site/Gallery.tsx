import { Reveal } from "./Reveal";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import g5 from "@/assets/gallery-5.jpg";
import g6 from "@/assets/gallery-6.jpg";

const ITEMS = [
  { src: g1, alt: "Premium enterijer sa očišćenim vunenim tepihom u stanu u Beogradu", h: "row-span-2" },
  { src: g2, alt: "Dubinsko pranje fotelje i nameštaja u domaćinstvu", h: "" },
  { src: g3, alt: "Hotelski tepih posle profesionalnog pranja", h: "" },
  { src: g5, alt: "Detalj opšivenog tepiha sa novim resama", h: "row-span-2" },
  { src: g4, alt: "Pranje dušeka parom — higijena spavaće sobe", h: "" },
  { src: g6, alt: "Preuzimanje i dostava tepiha na adresu u Beogradu", h: "" },
];

export function Gallery() {
  return (
    <section className="bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="mb-5 inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.35em] text-stone">
                <span className="h-px w-10 bg-gold" /> Galerija
              </div>
              <h2 className="font-display text-balance text-4xl leading-tight md:text-6xl">
                Rezultati našeg
                <span className="italic gold-text"> rada.</span>
              </h2>
            </div>
          </div>
        </Reveal>

        <div className="grid auto-rows-[220px] grid-cols-2 gap-3 md:auto-rows-[280px] md:grid-cols-3 md:gap-5">
          {ITEMS.map((it, i) => (
            <Reveal key={i} delay={(i % 3) * 80} className={it.h}>
              <div className="group relative h-full w-full overflow-hidden rounded-sm border border-border">
                <img
                  src={it.src}
                  alt={it.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[color-mix(in_oklab,var(--ink-deep)_75%,transparent)] via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="pointer-events-none absolute bottom-4 left-4 translate-y-2 text-xs uppercase tracking-[0.25em] text-cream opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  {it.alt}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
