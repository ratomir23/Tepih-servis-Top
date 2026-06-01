import { Reveal } from "./Reveal";

export interface ContentBlock {
  title: string;
  body: string;
}

export function ContentSections({
  eyebrow,
  heading,
  headingAccent,
  intro,
  blocks,
  variant = "light",
}: {
  eyebrow?: string;
  heading?: string;
  headingAccent?: string;
  intro?: string;
  blocks: ContentBlock[];
  variant?: "light" | "cream";
}) {
  const bg = variant === "cream" ? "bg-cream" : "bg-background";
  return (
    <section className={`${bg} py-14 lg:py-20`}>
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {(eyebrow || heading) && (
          <Reveal>
            <div className="mb-16 max-w-3xl">
              {eyebrow && (
                <div className="mb-5 inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.35em] text-stone">
                  <span className="h-px w-10 bg-gold" />
                  {eyebrow}
                </div>
              )}
              {heading && (
                <h2 className="font-display text-balance text-4xl leading-tight md:text-5xl">
                  {heading}
                  {headingAccent && <span className="italic gold-text"> {headingAccent}</span>}
                </h2>
              )}
              {intro && <p className="mt-6 max-w-2xl text-muted-foreground">{intro}</p>}
            </div>
          </Reveal>
        )}

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-border bg-border md:grid-cols-2">
          {blocks.map((b, i) => (
            <Reveal key={b.title} delay={(i % 4) * 60}>
              <div className="flex h-full flex-col gap-4 bg-card p-8 md:p-10">
                <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-gold">
                  <span className="font-display text-sm text-stone">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="h-px w-6 bg-gold/60" />
                </div>
                <h3 className="font-display text-2xl text-balance md:text-3xl">{b.title}</h3>
                <p className="text-muted-foreground">{b.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
