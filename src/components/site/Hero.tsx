import { useEffect, useRef } from "react";
import { Phone } from "lucide-react";

export function Hero() {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    const tryPlay = () => el.play().catch(() => {});
    if (el.readyState >= 2) tryPlay();
    else el.addEventListener("loadeddata", tryPlay, { once: true });
  }, []);

  return (
    <section id="pocetna" className="relative w-full overflow-hidden bg-ink text-cream">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_at_top,_color-mix(in_oklab,_var(--emerald-glow)_28%,_transparent),_transparent_70%)]" />
      <div className="pointer-events-none absolute -left-32 top-40 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,_color-mix(in_oklab,_var(--emerald-glow)_22%,_transparent),_transparent_70%)] blur-3xl" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[300px] bg-[radial-gradient(ellipse_at_bottom,_color-mix(in_oklab,_var(--gold)_6%,_transparent),_transparent_70%)]" />

      {/* Text */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 pt-16 pb-4 sm:px-6 sm:pt-20 lg:px-10 lg:pt-28 lg:pb-10">
        <div className="max-w-3xl">
          <div className="mb-3 inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-cream/70 sm:text-[11px] sm:tracking-[0.35em] lg:mb-5">
            <span className="h-px w-8 bg-gold sm:w-10" />
            Beograd · Premium servis tepiha
          </div>

          <h1 className="font-display text-[2.1rem] leading-[1] text-balance text-cream sm:text-5xl md:text-6xl lg:text-[6.5rem]">
            Tepisi koji izgledaju
            <span className="block italic gold-text">kao novi.</span>
          </h1>

          <p className="mt-3 max-w-2xl text-[13px] leading-snug text-cream/75 sm:mt-4 sm:text-base md:text-lg lg:mt-6 lg:text-xl">
            Profesionalno bazensko i dubinsko pranje tepiha i nameštaja u Beogradu —
            sa besplatnim preuzimanjem i dostavom na vašu adresu.
          </p>
        </div>
      </div>

      {/* Video */}
      <div className="relative z-10 px-4 pb-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-6xl">
          <div className="relative overflow-hidden rounded-2xl bg-ink-deep shadow-[0_30px_80px_-30px_color-mix(in_oklab,var(--ink-deep)_90%,transparent),0_0_0_1px_color-mix(in_oklab,var(--gold)_18%,transparent)] ring-1 ring-white/5 lg:rounded-3xl">
            <div className="relative aspect-[4/3] w-full">
              <video
                ref={videoRef}
                src="/hero.mp4"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                disablePictureInPicture
                aria-hidden="true"
                tabIndex={-1}
                className="absolute inset-0 h-full w-full object-cover object-center"
                style={{ filter: "saturate(1.05) contrast(1.04) brightness(1.06)" }}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[color-mix(in_oklab,var(--ink-deep)_60%,transparent)] via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="relative z-10 mx-auto max-w-2xl px-5 pt-3 sm:px-6 lg:px-10">
        <a
          href="tel:+381600000000"
          className="flex w-full items-center justify-center gap-2.5 rounded-full border border-gold/50 bg-gold px-6 py-4 text-[12px] font-medium uppercase tracking-[0.2em] text-ink shadow-[0_15px_40px_-12px_rgba(212,175,55,0.65)] transition-all hover:gold-glow sm:text-sm"
        >
          <Phone className="h-4 w-4" />
          Pozovi za BESPLATNO preuzimanje
        </a>
      </div>

      {/* Feature bullets */}
      <div className="relative z-10 mx-auto max-w-6xl px-5 pb-10 pt-5 sm:px-6 sm:pb-14 lg:px-10 lg:pb-20">
        <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 border-t border-cream/10 pt-4 sm:gap-y-3 sm:pt-6 md:grid-cols-4 lg:gap-x-6">
          {[
            "Besplatno preuzimanje u Beogradu",
            "Bazensko pranje",
            "Dubinsko čišćenje",
            "Brz odgovor",
          ].map((b) => (
            <div
              key={b}
              className="flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-cream/75 sm:text-[11px] sm:tracking-[0.2em]"
            >
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold shadow-[0_0_10px_rgba(212,175,55,0.7)]" />
              {b}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
