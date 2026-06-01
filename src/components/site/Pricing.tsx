import { useMemo, useState } from "react";
import { Phone, Calculator as CalcIcon } from "lucide-react";
import { Reveal } from "./Reveal";

type Service = {
  id: string;
  name: string;
  unit: "m2" | "qty" | "m" | "address" | "quote";
  price: number;
  hint?: string;
};

const SERVICES: Service[] = [
  { id: "bazensko", name: "Bazensko pranje (obe strane)", unit: "m2", price: 550 },
  { id: "dubinsko-tepih", name: "Dubinsko mašinsko čišćenje tepiha", unit: "m2", price: 420 },
  { id: "rucno-veliki", name: "Ručno totalno pranje velikih", unit: "m2", price: 590 },
  { id: "rucno-mali", name: "Ručno totalno pranje malih", unit: "m2", price: 520 },
  { id: "opsivanje", name: "Opšivanje ivica tepiha", unit: "m2", price: 350 },
  { id: "ojacavanje", name: "Ojačavanje ivice (traka)", unit: "m2", price: 500 },
  { id: "zavese", name: "Pranje zavesa", unit: "m2", price: 350 },
  { id: "namestaj-sedno", name: "Dubinsko pranje nameštaja — sedno mesto", unit: "qty", price: 1200, hint: "broj sedišta" },
  { id: "stolica", name: "Stolica / tabure", unit: "qty", price: 600, hint: "komada" },
  { id: "jastuk-veliki", name: "Jastuk veliki", unit: "qty", price: 700, hint: "komada" },
  { id: "jastuk-mali", name: "Jastuk mali", unit: "qty", price: 400, hint: "komada" },
  { id: "single", name: "Single dušek", unit: "qty", price: 1800, hint: "komada" },
  { id: "bracni", name: "Bračni dušek", unit: "qty", price: 2800, hint: "komada" },
  { id: "kolica", name: "Pranje dečijih kolica", unit: "qty", price: 3500, hint: "komada" },
  { id: "rese-svilene", name: "Izrada novih resa — svilene", unit: "m", price: 1700, hint: "dužnih metara" },
  { id: "rese-vunene", name: "Izrada novih resa — vunene", unit: "m", price: 1500, hint: "dužnih metara" },
  { id: "rese-pamucne", name: "Izrada novih resa — pamučne", unit: "m", price: 1200, hint: "dužnih metara" },
  { id: "dostava", name: "Dostava", unit: "address", price: 300, hint: "po adresi" },
  { id: "kancelarije", name: "Dubinsko pranje kancelarija / hotela / apartmana", unit: "quote", price: 0 },
];

export function Pricing() {
  const [serviceId, setServiceId] = useState(SERVICES[0].id);
  const [width, setWidth] = useState("2");
  const [height, setHeight] = useState("3");
  const [qty, setQty] = useState("1");

  const service = useMemo(() => SERVICES.find((s) => s.id === serviceId)!, [serviceId]);

  const total = useMemo(() => {
    if (service.unit === "quote") return null;
    if (service.unit === "m2") {
      const w = parseFloat(width) || 0;
      const h = parseFloat(height) || 0;
      const area = Math.max(w * h, 0);
      return Math.round(area * service.price);
    }
    const q = Math.max(parseInt(qty) || 0, 0);
    return q * service.price;
  }, [service, width, height, qty]);

  return (
    <section id="cena" className="bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-3xl px-5 lg:px-10">
        <Reveal>
          <div className="mb-8 text-center">
            <div className="mb-4 inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.35em] text-stone">
              <span className="h-px w-10 bg-gold" /> Kalkulator
            </div>
            <h2 className="font-display text-balance text-3xl leading-tight md:text-5xl">
              Kalkulator za obračun
              <span className="block italic gold-text">pranja.</span>
            </h2>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-gold/20 bg-ink p-6 text-cream shadow-[0_30px_80px_-30px_color-mix(in oklab,var(--ink-deep) 85%,transparent)] lg:p-10">
            <div className="pointer-events-none absolute -top-24 right-0 h-64 w-64 rounded-full bg-gold/10 blur-3xl" />

            <div className="relative flex items-center gap-3 border-b border-cream/10 pb-5">
              <CalcIcon className="h-5 w-5 text-gold" />
              <div className="text-[11px] uppercase tracking-[0.3em] text-cream/70">
                Obračun cene u RSD
              </div>
            </div>

            <div className="relative mt-6 space-y-5">
              <label className="block">
                <span className="mb-2 block text-[10px] uppercase tracking-[0.25em] text-cream/60">
                  Usluga
                </span>
                <select
                  value={serviceId}
                  onChange={(e) => setServiceId(e.target.value)}
                  className="w-full rounded-lg border border-cream/15 bg-ink-deep/60 px-4 py-3.5 text-sm text-cream outline-none transition focus:border-gold/60"
                >
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.id} className="bg-ink">
                      {s.name}
                    </option>
                  ))}
                </select>
              </label>

              {service.unit === "m2" && (
                <div className="grid grid-cols-2 gap-3">
                  <label className="block">
                    <span className="mb-2 block text-[10px] uppercase tracking-[0.25em] text-cream/60">
                      Širina (m)
                    </span>
                    <input
                      type="number"
                      min="0"
                      step="0.1"
                      value={width}
                      onChange={(e) => setWidth(e.target.value)}
                      className="w-full rounded-lg border border-cream/15 bg-ink-deep/60 px-4 py-3.5 text-sm text-cream outline-none transition focus:border-gold/60"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-[10px] uppercase tracking-[0.25em] text-cream/60">
                      Dužina (m)
                    </span>
                    <input
                      type="number"
                      min="0"
                      step="0.1"
                      value={height}
                      onChange={(e) => setHeight(e.target.value)}
                      className="w-full rounded-lg border border-cream/15 bg-ink-deep/60 px-4 py-3.5 text-sm text-cream outline-none transition focus:border-gold/60"
                    />
                  </label>
                </div>
              )}

              {(service.unit === "qty" || service.unit === "m" || service.unit === "address") && (
                <label className="block">
                  <span className="mb-2 block text-[10px] uppercase tracking-[0.25em] text-cream/60">
                    Količina {service.hint ? `(${service.hint})` : ""}
                  </span>
                  <input
                    type="number"
                    min="0"
                    step="1"
                    value={qty}
                    onChange={(e) => setQty(e.target.value)}
                    className="w-full rounded-lg border border-cream/15 bg-ink-deep/60 px-4 py-3.5 text-sm text-cream outline-none transition focus:border-gold/60"
                  />
                </label>
              )}

              <div className="rounded-xl border border-gold/30 bg-gradient-to-br from-gold/10 to-transparent p-5 text-center transition-all">
                {service.unit === "quote" ? (
                  <>
                    <div className="text-[10px] uppercase tracking-[0.3em] text-cream/60">
                      Cena
                    </div>
                    <div className="mt-2 font-display text-3xl gold-text">Po dogovoru</div>
                    <p className="mt-2 text-xs text-cream/65">
                      Pozovite nas za individualnu procenu i termin.
                    </p>
                  </>
                ) : (
                  <>
                    <div className="text-[10px] uppercase tracking-[0.3em] text-cream/60">
                      Ukupna cena
                    </div>
                    <div className="mt-2 font-display text-4xl gold-text">
                      {(total ?? 0).toLocaleString("sr-RS")} RSD
                    </div>
                    <div className="mt-1 text-[10px] uppercase tracking-[0.25em] text-cream/50">
                      {service.unit === "m2"
                        ? `${service.price} din/m²`
                        : service.unit === "m"
                          ? `${service.price} din/m`
                          : service.unit === "address"
                            ? `${service.price} din/adresa`
                            : `${service.price} din/kom`}
                    </div>
                  </>
                )}
              </div>

              <a
                href="tel:+381600000000"
                className="flex w-full items-center justify-center gap-2.5 rounded-full bg-gold px-6 py-4 text-[12px] font-medium uppercase tracking-[0.2em] text-ink shadow-[0_15px_40px_-12px_rgba(212,175,55,0.65)] transition-all hover:gold-glow sm:text-sm"
              >
                <Phone className="h-4 w-4" />
                Pozovi odmah
              </a>

              <p className="text-center text-[10px] uppercase tracking-[0.25em] text-cream/45">
                Konačna cena se potvrđuje nakon pregleda
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
