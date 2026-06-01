import { useState } from "react";
import { Plus } from "lucide-react";
import { Reveal } from "./Reveal";

export function ServiceFAQ({
  items,
  heading = "Često postavljana",
  headingAccent = "pitanja.",
}: {
  items: { q: string; a: string }[];
  heading?: string;
  headingAccent?: string;
}) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="bg-cream py-14 lg:py-20">
      <div className="mx-auto max-w-4xl px-6 lg:px-10">
        <Reveal>
          <div className="mb-14">
            <div className="mb-5 inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.35em] text-stone">
              <span className="h-px w-10 bg-gold" /> FAQ
            </div>
            <h2 className="font-display text-balance text-4xl leading-tight md:text-5xl">
              {heading} <span className="italic gold-text">{headingAccent}</span>
            </h2>
          </div>
        </Reveal>

        <div
          className="divide-y divide-border border-y border-border"
          itemScope
          itemType="https://schema.org/FAQPage"
        >
          {items.map((it, i) => {
            const isOpen = open === i;
            return (
              <div
                key={it.q}
                itemScope
                itemProp="mainEntity"
                itemType="https://schema.org/Question"
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                >
                  <span className="font-display text-lg md:text-xl" itemProp="name">
                    {it.q}
                  </span>
                  <Plus
                    className={`h-5 w-5 shrink-0 text-gold transition-transform duration-500 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  />
                </button>
                <div
                  className={`grid overflow-hidden transition-all duration-500 ${
                    isOpen ? "grid-rows-[1fr] pb-6" : "grid-rows-[0fr]"
                  }`}
                  itemScope
                  itemProp="acceptedAnswer"
                  itemType="https://schema.org/Answer"
                >
                  <div className="min-h-0">
                    <p className="max-w-2xl text-muted-foreground" itemProp="text">
                      {it.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
