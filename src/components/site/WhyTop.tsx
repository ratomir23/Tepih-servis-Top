import { Reveal } from "./Reveal";
import { Sparkles, Shield, Leaf, Heart, Truck, MessageSquare, Building2 } from "lucide-react";

const ITEMS = [
  { i: Sparkles, t: "Profesionalna oprema", d: "Industrijski sistemi za pranje, ispiranje i sušenje." },
  { i: Shield, t: "Bezbedna hemija", d: "Sredstva pažljivo odabrana za vlakna i ljude." },
  { i: Leaf, t: "Pažljiv odnos prema materijalima", d: "Svaki tepih dobija tretman po svojoj prirodi." },
  { i: Heart, t: "Pogodno za porodice sa decom", d: "Nežni tretman bez agresivnih ostataka." },
  { i: Truck, t: "Preuzimanje i dostava", d: "Dolazimo i vraćamo, vi se ne mučite." },
  { i: MessageSquare, t: "Jasna komunikacija", d: "Brz odgovor i precizna procena." },
  { i: Building2, t: "Stanovi i firme", d: "Privatni klijenti, hoteli i poslovni prostori." },
];

export function WhyTop() {
  return (
    <section className="bg-cream py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="mb-16 max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.35em] text-stone">
              <span className="h-px w-10 bg-gold" /> Zašto TOP
            </div>
            <h2 className="font-display text-balance text-4xl leading-tight md:text-6xl">
              Zašto Tepih Servis
              <span className="italic gold-text"> Top?</span>
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-px bg-border md:grid-cols-2 lg:grid-cols-4">
          {ITEMS.map((it, i) => (
            <Reveal key={it.t} delay={(i % 4) * 80}>
              <div className="group h-full bg-cream p-8 transition-colors hover:bg-card">
                <it.i className="h-6 w-6 text-gold" strokeWidth={1.2} />
                <h3 className="mt-6 font-display text-xl">{it.t}</h3>
                <p className="mt-3 text-sm text-muted-foreground">{it.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
