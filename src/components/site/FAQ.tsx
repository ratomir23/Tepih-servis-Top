import { useState } from "react";
import { Plus } from "lucide-react";
import { Reveal } from "./Reveal";

const ITEMS = [
  { q: "Koliko traje pranje?", a: "U proseku 2–4 dana, u zavisnosti od materijala, dimenzija i vremenskih uslova za sušenje." },
  { q: "Da li dolazite po tepih?", a: "Da, organizujemo besplatno preuzimanje i dostavu u celom Beogradu." },
  { q: "Da li radite ceo Beograd?", a: "Da, pokrivamo sve opštine grada Beograda." },
  { q: "Da li perete ugaone garniture?", a: "Da, vršimo dubinsko pranje ugaonih garnitura, sofa i fotelja na adresi." },
  { q: "Kako se određuje cena?", a: "Cena zavisi od dimenzije, vrste materijala i tipa usluge. Pozovite nas i odmah dobijate okvirnu procenu." },
  { q: "Da li radite antivirusno pranje?", a: "Da, primenjujemo dodatni antivirusni tretman koji uklanja bakterije i alergene." },
  { q: "Da li vraćate tepih upakovan?", a: "Da, svaki tepih vraćamo uredno upakovan i spreman za postavljanje." },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="bg-cream py-16 lg:py-24">
      <div className="mx-auto max-w-4xl px-6 lg:px-10">
        <Reveal>
          <div className="mb-10">
            <div className="mb-5 inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.35em] text-stone">
              <span className="h-px w-10 bg-gold" /> FAQ
            </div>
            <h2 className="font-display text-balance text-4xl leading-tight md:text-6xl">
              Često postavljana
              <span className="italic gold-text"> pitanja.</span>
            </h2>
          </div>
        </Reveal>

        <div className="divide-y divide-border border-y border-border">
          {ITEMS.map((it, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={it.q}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="group flex w-full items-center justify-between gap-6 py-7 text-left"
                >
                  <span className="font-display text-xl md:text-2xl">{it.q}</span>
                  <Plus
                    className={`h-5 w-5 shrink-0 text-gold transition-transform duration-500 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  />
                </button>
                <div
                  className={`grid overflow-hidden transition-all duration-500 ${
                    isOpen ? "grid-rows-[1fr] pb-7" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="min-h-0">
                    <p className="max-w-2xl text-muted-foreground">{it.a}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
