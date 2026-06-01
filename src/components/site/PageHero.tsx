import { Phone } from "lucide-react";
import { Reveal } from "./Reveal";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  titleAccent?: string;
  lead: string;
  image: string;
  badges?: string[];
}

export function PageHero({ eyebrow, title, titleAccent, lead, image, badges }: PageHeroProps) {
  return (
    <section className="relative w-full overflow-hidden bg-ink text-cream">
      <div className="absolute inset-0">
        <img src={image} alt={title} className="h-full w-full object-cover opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-b from-[color-mix(in_oklab,var(--ink-deep)_80%,transparent)] via-[color-mix(in_oklab,var(--ink)_50%,transparent)] to-[color-mix(in_oklab,var(--ink-deep)_90%,transparent)]" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[80vh] max-w-7xl flex-col justify-end px-6 pb-20 pt-36 lg:px-10 lg:pb-28 lg:pt-44">
        <Reveal>
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.35em] text-cream/70">
              <span className="h-px w-10 bg-gold" />
              {eyebrow}
            </div>
            <h1 className="font-display text-4xl leading-[1.02] text-balance text-cream md:text-6xl lg:text-7xl">
              {title}
              {titleAccent && <span className="block italic gold-text">{titleAccent}</span>}
            </h1>
            <p className="mt-7 max-w-2xl text-base text-cream/80 md:text-lg">{lead}</p>

            <div className="mt-8 flex">
              <a
                href="tel:+381600000000"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-gold px-7 py-4 text-xs font-medium uppercase tracking-[0.2em] text-ink transition-all hover:gold-glow"
              >
                <Phone className="h-4 w-4" />
                Pozovi za besplatno preuzimanje
              </a>
            </div>

            {badges && badges.length > 0 && (
              <div className="mt-12 grid grid-cols-2 gap-4 border-t border-cream/15 pt-7 md:grid-cols-4">
                {badges.map((b) => (
                  <div
                    key={b}
                    className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-cream/70"
                  >
                    <span className="h-1 w-1 rounded-full bg-gold" />
                    {b}
                  </div>
                ))}
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
