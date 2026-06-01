import { Phone } from "lucide-react";
import { Reveal } from "./Reveal";

export function FinalCTA() {
  return (
    <section id="kontakt" className="relative overflow-hidden bg-ink py-20 text-cream lg:py-28">
      {/* Animated gold gradients */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-1/3 h-[500px] w-[500px] rounded-full bg-gold/15 blur-[140px] animate-float" />
        <div
          className="absolute right-0 top-10 h-[400px] w-[400px] rounded-full bg-gold/10 blur-[120px] animate-float"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <div className="relative mx-auto max-w-5xl px-6 text-center lg:px-10">
        <Reveal>
          <div className="mb-6 inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.35em] text-cream/60">
            <span className="h-px w-10 bg-gold" /> Završni korak
          </div>
          <h2 className="font-display text-balance text-5xl leading-[1.05] md:text-7xl lg:text-[6rem]">
            Vaš tepih može izgledati
            <span className="block italic gold-text">mnogo bolje već ove nedelje.</span>
          </h2>

          <div className="mt-10 flex justify-center">
            <a
              href="tel:+381600000000"
              className="inline-flex items-center justify-center gap-3 rounded-full bg-gold px-10 py-5 text-sm font-medium uppercase tracking-[0.2em] text-ink transition-all hover:gold-glow"
            >
              <Phone className="h-4 w-4" />
              Pozovite odmah
            </a>
          </div>

          <div className="mt-16 hairline-gold mx-auto w-40" />
        </Reveal>
      </div>
    </section>
  );
}
