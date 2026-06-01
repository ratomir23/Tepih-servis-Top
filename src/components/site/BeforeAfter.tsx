import { useRef, useState } from "react";
import before from "@/assets/before.jpg";
import after from "@/assets/after.jpg";
import { Reveal } from "./Reveal";

export function BeforeAfter() {
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const onMove = (clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const p = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(0, Math.min(100, p)));
  };

  return (
    <section id="pre-posle" className="bg-cream py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="mb-16 max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.35em] text-stone">
              <span className="h-px w-10 bg-gold" /> Pre · Posle
            </div>
            <h2 className="font-display text-balance text-4xl leading-tight md:text-6xl">
              Razlika se vidi
              <span className="italic gold-text"> odmah.</span>
            </h2>
          </div>
        </Reveal>

        <Reveal>
          <div
            ref={ref}
            className="relative aspect-[16/10] w-full select-none overflow-hidden rounded-sm border border-border luxe-shadow"
            onMouseMove={(e) => dragging.current && onMove(e.clientX)}
            onMouseUp={() => (dragging.current = false)}
            onMouseLeave={() => (dragging.current = false)}
            onTouchMove={(e) => onMove(e.touches[0].clientX)}
          >
            <img src={after} alt="Posle pranja" className="absolute inset-0 h-full w-full object-cover" />
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
            >
              <img src={before} alt="Pre pranja" className="h-full w-full object-cover" />
            </div>

            {/* Labels */}
            <div className="absolute left-5 top-5 rounded-full bg-ink-deep/70 px-3 py-1 text-[10px] uppercase tracking-[0.3em] text-cream backdrop-blur-md">
              Pre
            </div>
            <div className="absolute right-5 top-5 rounded-full bg-gold px-3 py-1 text-[10px] uppercase tracking-[0.3em] text-ink">
              Posle
            </div>

            {/* Divider */}
            <div
              className="absolute inset-y-0 w-px bg-gold cursor-ew-resize"
              style={{ left: `${pos}%` }}
              onMouseDown={() => (dragging.current = true)}
              onTouchStart={() => (dragging.current = true)}
            >
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-gold bg-cream gold-glow">
                  <span className="text-gold">⇆</span>
                </div>
              </div>
            </div>

            <input
              type="range"
              min={0}
              max={100}
              value={pos}
              onChange={(e) => setPos(Number(e.target.value))}
              className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
              aria-label="Pre i posle slider"
            />
          </div>
        </Reveal>

        <div className="mt-8 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <p className="text-sm uppercase tracking-[0.25em] text-muted-foreground">
            Pomerite da vidite razliku.
          </p>
          <a
            href="tel:+381600000000"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-background transition-all hover:gold-glow"
          >
            Pozovite za procenu
          </a>
        </div>
      </div>
    </section>
  );
}
