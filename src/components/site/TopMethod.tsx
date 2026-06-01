import process from "@/assets/process.jpg";
import { Reveal } from "./Reveal";

const METHOD = [
  { n: "I", t: "Pregled i procena materijala", d: "Identifikujemo vlakna, boje i osetljiva mesta." },
  { n: "II", t: "Dubinsko otresanje i priprema", d: "Mehaničko uklanjanje suve prljavštine i prašine." },
  { n: "III", t: "Bazensko pranje", d: "Potapanje u kontrolisanoj kupki sa pažljivo doziranom hemijom." },
  { n: "IV", t: "Ispiranje do bistre vode", d: "Višekratno ispiranje dok voda ne postane potpuno čista." },
  { n: "V", t: "Sušenje i završna kontrola", d: "Kontrolisano sušenje i pregled svakog detalja." },
];

export function TopMethod() {
  return (
    <section className="relative overflow-hidden bg-ink text-cream py-16 lg:py-24">
      <div className="absolute inset-0 opacity-30">
        <img src={process} alt="" className="h-full w-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/80 to-ink" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="mb-20 max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.35em] text-cream/60">
              <span className="h-px w-10 bg-gold" /> Naš sistem
            </div>
            <h2 className="font-display text-balance text-4xl leading-tight text-cream md:text-6xl">
              <span className="gold-text">TOP</span> metoda pranja
            </h2>
            <p className="mt-6 max-w-xl text-cream/70">
              Pet preciznih koraka koje primenjujemo na svaki tepih — od procene materijala do
              završne kontrole. Bez prečica, bez kompromisa.
            </p>
          </div>
        </Reveal>

        <div className="relative grid gap-px bg-cream/10 md:grid-cols-5">
          {METHOD.map((m, i) => (
            <Reveal key={m.n} delay={i * 100}>
              <div className="group relative h-full bg-ink p-8 transition-colors hover:bg-ink-soft">
                <div className="font-display text-5xl gold-text">{m.n}</div>
                <div className="mt-6 h-px w-10 bg-gold/60 transition-all group-hover:w-16" />
                <h3 className="mt-6 font-display text-xl text-cream">{m.t}</h3>
                <p className="mt-3 text-sm text-cream/65">{m.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
