import { Reveal } from "./Reveal";

const STEPS = [
  { n: "01", t: "Pozovete nas telefonom", d: "Jedan poziv i odgovor istog dana — bez komplikacija." },
  { n: "02", t: "Dolazimo na adresu", d: "Preuzimamo tepih u terminu koji vama odgovara." },
  { n: "03", t: "Profesionalno peremo i sušimo", d: "Bazensko i dubinsko pranje + kontrolisano sušenje." },
  { n: "04", t: "Vraćamo čisto i upakovano", d: "Dostavljamo na vašu adresu, uredno upakovano." },
];

export function HowItWorks() {
  return (
    <section id="kako" className="relative bg-cream py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="mb-12 max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.35em] text-stone">
              <span className="h-px w-10 bg-gold" /> Kako radimo
            </div>
            <h2 className="font-display text-balance text-4xl leading-tight md:text-6xl">
              Vi samo pozovete.
              <span className="block italic gold-text">Sve ostalo radimo mi.</span>
            </h2>
          </div>
        </Reveal>

        {/* Desktop horizontal timeline */}
        <div className="relative hidden lg:block">
          <div className="absolute left-0 right-0 top-12 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
          <div className="grid grid-cols-4 gap-8">
            {STEPS.map((s, i) => (
              <Reveal key={s.n} delay={i * 120}>
                <div className="relative">
                  <div className="relative z-10 mx-auto flex h-24 w-24 items-center justify-center rounded-full border border-gold/40 bg-cream font-display text-2xl text-foreground card-shadow">
                    {s.n}
                    <span className="absolute -inset-2 rounded-full border border-gold/20" />
                  </div>
                  <div className="mt-8 text-center">
                    <h3 className="font-display text-2xl">{s.t}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Mobile cards */}
        <div className="grid gap-4 lg:hidden">
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 80}>
              <div className="flex gap-5 rounded-sm border border-border bg-card p-6 card-shadow">
                <div className="font-display text-3xl gold-text">{s.n}</div>
                <div>
                  <h3 className="font-display text-xl">{s.t}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
