import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";

const ALL = [
  { to: "/bazensko-pranje-tepiha", label: "Bazensko pranje tepiha" },
  { to: "/antivirusno-pranje-tepiha", label: "Antivirusno pranje tepiha" },
  { to: "/dubinsko-ciscenje", label: "Dubinsko čišćenje nameštaja" },
  { to: "/opsivanje-i-prekrajanje-tepiha", label: "Opšivanje i prekrajanje" },
  { to: "/izrada-novih-resa-tepiha", label: "Izrada novih resa" },
  { to: "/kako-radimo", label: "Kako radimo" },
  { to: "/cenovnik", label: "Cenovnik" },
] as const;

export function RelatedServices({ exclude }: { exclude?: string }) {
  const items = ALL.filter((a) => a.to !== exclude).slice(0, 4);
  return (
    <section className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="mb-10 flex items-end justify-between gap-6">
            <h2 className="font-display text-2xl md:text-3xl">
              Povezane <span className="italic gold-text">usluge</span>
            </h2>
          </div>
        </Reveal>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
          {items.map((it) => (
            <Link
              key={it.to}
              to={it.to}
              className="group flex items-center justify-between rounded-sm border border-border bg-card p-5 transition-all hover:-translate-y-1 hover:card-shadow"
            >
              <span className="font-display text-base">{it.label}</span>
              <ArrowUpRight className="h-4 w-4 text-gold transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
