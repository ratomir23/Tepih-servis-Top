import { Link } from "@tanstack/react-router";
import { Reveal } from "./Reveal";
import carpet from "@/assets/service-carpet.jpg";
import sofa from "@/assets/service-sofa.jpg";
import ugaona from "@/assets/service-ugaona.jpg";
import rese from "@/assets/service-rese.jpg";
import dusek from "@/assets/service-dusek.jpg";
import hotel from "@/assets/service-hotel.jpg";
import antivirus from "@/assets/service-antivirus.jpg";
import opsivanje from "@/assets/service-opsivanje.jpg";
import { ArrowUpRight } from "lucide-react";

const SERVICES = [
  { t: "Bazensko pranje tepiha", d: "Pranje obe strane uz ispiranje do bistre kapi.", img: carpet, alt: "Bazensko pranje tepiha u Beogradu — profesionalna kada za pranje", to: "/bazensko-pranje-tepiha" as const },
  { t: "Antivirusno pranje tepiha", d: "Higijenski tretman bezbedan za decu i ljubimce.", img: antivirus, alt: "Antivirusno pranje tepiha — bezbedno za decu i kućne ljubimce", to: "/antivirusno-pranje-tepiha" as const },
  { t: "Dubinsko čišćenje nameštaja", d: "Garniture, fotelje i dušeci — kao novi.", img: sofa, alt: "Dubinsko čišćenje nameštaja — fotelja i garnitura", to: "/dubinsko-ciscenje" as const },
  { t: "Pranje ugaonih garnitura", d: "Specijalizovan pristup za velike i osetljive komade.", img: ugaona, alt: "Pranje ugaone garniture u stanu u Beogradu", to: "/dubinsko-ciscenje" as const },
  { t: "Opšivanje i prekrajanje", d: "Profesionalna obrada ivica i prilagođavanje dimenzija.", img: opsivanje, alt: "Opšivanje tepiha mašinom — obrada ivica", to: "/opsivanje-i-prekrajanje-tepiha" as const },
  { t: "Izrada novih resa", d: "Pamučne, vunene i svilene rese po meri.", img: rese, alt: "Izrada novih resa za tepihe — ručni rad", to: "/izrada-novih-resa-tepiha" as const },
  { t: "Pranje dušeka", d: "Higijena spavaće sobe na najvišem nivou.", img: dusek, alt: "Pranje dušeka parom — higijena spavaće sobe", to: "/dubinsko-ciscenje" as const },
  { t: "Hoteli, apartmani i firme", d: "Ugovorena saradnja sa garantovanim terminima.", img: hotel, alt: "Pranje tepiha za hotele i apartmane u Beogradu", to: "/o-nama" as const },
];

export function Services() {
  return (
    <section id="usluge" className="bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="mb-5 inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.35em] text-stone">
                <span className="h-px w-10 bg-gold" /> Usluge
              </div>
              <h2 className="font-display text-balance text-4xl leading-tight md:text-6xl">
                Kompletna nega za tepihe
                <span className="block italic gold-text">i nameštaj.</span>
              </h2>
            </div>
            <p className="max-w-sm text-muted-foreground">
              Svaki materijal traži svoj pristup. Mi biramo metodu, hemiju i temperaturu prema vašem komadu.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s, i) => (
            <Reveal key={s.t} delay={(i % 4) * 80}>
              <Link
                to={s.to}
                className="group relative block overflow-hidden rounded-sm border border-border bg-card transition-all duration-500 hover:-translate-y-1 hover:card-shadow"
              >
                <div className="relative aspect-[5/3] overflow-hidden md:aspect-[4/3]">
                  <img
                    src={s.img}
                    alt={s.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[color-mix(in_oklab,var(--ink-deep)_70%,transparent)] via-transparent to-transparent" />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-xl">{s.t}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
                  <div className="mt-5 inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-foreground">
                    Saznaj više
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
