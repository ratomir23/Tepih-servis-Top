import { Reveal } from "./Reveal";

const ITEMS = ["Prašina", "Grinje", "Neprijatni mirisi", "Alergeni", "Bakterije"];

export function Health() {
  return (
    <section className="relative overflow-hidden bg-ink py-16 text-cream lg:py-24">
      {/* Subtle particle dots */}
      <div className="pointer-events-none absolute inset-0 opacity-40">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 30%, oklch(0.78 0.10 80 / 0.08) 0, transparent 40%), radial-gradient(circle at 80% 70%, oklch(0.78 0.10 80 / 0.06) 0, transparent 40%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(oklch(0.78 0.10 80 / 0.15) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <Reveal>
            <div>
              <div className="mb-5 inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.35em] text-cream/60">
                <span className="h-px w-10 bg-gold" /> Higijena
              </div>
              <h2 className="font-display text-balance text-4xl leading-tight md:text-6xl">
                Ne čistimo samo fleke.
                <span className="block italic gold-text">Čistimo ono što se ne vidi.</span>
              </h2>
              <p className="mt-6 max-w-lg text-cream/70">
                Vlakna tepiha tokom godina apsorbuju ono što obično usisivanje ne može da ukloni.
                Naš tretman dolazi do najdublje strukture vlakana.
              </p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <ul className="grid gap-3">
              {ITEMS.map((i, idx) => (
                <li
                  key={i}
                  className="flex items-center justify-between border-b border-cream/10 py-5 text-lg"
                >
                  <span className="flex items-center gap-4">
                    <span className="font-display text-sm text-gold">
                      0{idx + 1}
                    </span>
                    <span className="text-cream/90">{i}</span>
                  </span>
                  <span className="h-1 w-1 rounded-full bg-gold" />
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
