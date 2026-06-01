import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { ServiceFAQ } from "@/components/site/ServiceFAQ";
import { FinalCTA } from "@/components/site/FinalCTA";
import { Phone, MessageCircle, Mail, MapPin, Clock, Send } from "lucide-react";
import img from "@/assets/gallery-4.jpg";

export const Route = createFileRoute("/kontakt")({
  head: () => ({
    meta: [
      { title: "Kontakt | Tepih Servis Top Beograd" },
      { name: "description", content: "Kontaktirajte Tepih Servis Top za pranje tepiha, dubinsko čišćenje nameštaja i preuzimanje u Beogradu." },
      { property: "og:title", content: "Kontakt | Tepih Servis Top Beograd" },
      { property: "og:description", content: "Pošaljite slike i dobijte brzu procenu — Beograd i okolina." },
      { property: "og:image", content: img },
    ],
    links: [{ rel: "canonical", href: "https://tepihservistop.rs/kontakt" }],
  }),
  component: Page,
});

const CARDS = [
  { icon: Phone, label: "Telefon", value: "+381 60 000 0000", href: "tel:+381600000000" },
  { icon: MessageCircle, label: "Viber", value: "+381 60 000 0000", href: "viber://chat?number=%2B381600000000" },
  { icon: MessageCircle, label: "WhatsApp", value: "+381 60 000 0000", href: "https://wa.me/381600000000" },
  { icon: Mail, label: "Email", value: "info@tepihservistop.rs", href: "mailto:info@tepihservistop.rs" },
  { icon: Clock, label: "Radno vreme", value: "Pon–Sub 08:00–20:00", href: "#" },
  { icon: MapPin, label: "Lokacija", value: "Beograd i okolina", href: "#mapa" },
];

const FAQS = [
  { q: "Koliko brzo mogu dobiti odgovor?", a: "Tokom radnog vremena obično u roku od 30 minuta. Viber i WhatsApp su najbrži kanali." },
  { q: "Koji deo Beograda pokrivate?", a: "Sve opštine: Novi Beograd, Zemun, Vračar, Voždovac, Banovo brdo, Dorćol, Zvezdara, Palilula, Rakovica, Čukarica i okolina." },
  { q: "Mogu li poslati slike unapred?", a: "Da, pošaljite slike i dimenzije — vraćamo se sa procenom u kratkom roku." },
  { q: "Da li radite vikendom?", a: "Subota — redovno radno vreme. Nedelja — po dogovoru." },
];

function Page() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <>
      <PageHero
        eyebrow="Kontakt · Beograd"
        title="Pošaljite slike,"
        titleAccent="dobijte procenu."
        lead="Telefon, Viber ili WhatsApp — najbrži kanali do konkretne cene i termina preuzimanja."
        image={img}
        badges={["Beograd i okolina", "Brz odgovor", "Procena bez obaveze", "Pon–Sub 08–20"]}
      />

      {/* Contact cards */}
      <section className="bg-background py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {CARDS.map((c, i) => (
              <Reveal key={c.label} delay={(i % 3) * 60}>
                <a
                  href={c.href}
                  className="group flex items-start gap-4 rounded-sm border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:card-shadow"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 text-gold">
                    <c.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.3em] text-stone">
                      {c.label}
                    </div>
                    <div className="mt-1 font-display text-lg">{c.value}</div>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="bg-cream py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:px-10">
          <Reveal>
            <div>
              <div className="mb-5 inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.35em] text-stone">
                <span className="h-px w-10 bg-gold" /> Forma
              </div>
              <h2 className="font-display text-balance text-4xl leading-tight md:text-5xl">
                Pošaljite upit, vraćamo se
                <span className="italic gold-text"> u kratkom roku.</span>
              </h2>
              <p className="mt-6 max-w-md text-muted-foreground">
                Što više detalja navedete (vrsta tepiha, dimenzije, lokacija) — to je procena tačnija. Slike možete dodati i kasnije preko Vibera.
              </p>

              <div className="mt-8 space-y-4 text-sm">
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-gold" />
                  <a href="tel:+381600000000" className="hover:text-gold">+381 60 000 0000</a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-gold" />
                  <a href="mailto:info@tepihservistop.rs" className="hover:text-gold">info@tepihservistop.rs</a>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 text-gold" />
                  Beograd, Srbija
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="rounded-sm border border-border bg-card p-6 md:p-10"
            >
              {submitted ? (
                <div className="py-12 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold/40 text-gold">
                    <Send className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl">Hvala na poruci.</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Vraćamo vam se u kratkom roku.
                  </p>
                </div>
              ) : (
                <div className="space-y-5">
                  <Field label="Ime i prezime" name="name" />
                  <Field label="Telefon" name="phone" type="tel" />
                  <Field label="Lokacija (opština / adresa)" name="location" />
                  <SelectField
                    label="Usluga"
                    name="service"
                    options={[
                      "Bazensko pranje tepiha",
                      "Antivirusno pranje tepiha",
                      "Dubinsko čišćenje nameštaja",
                      "Opšivanje i prekrajanje",
                      "Izrada novih resa",
                      "Pranje dušeka",
                      "Drugo / više usluga",
                    ]}
                  />
                  <div>
                    <label className="text-[10px] uppercase tracking-[0.3em] text-stone">
                      Poruka
                    </label>
                    <textarea
                      name="message"
                      rows={4}
                      className="mt-2 w-full rounded-sm border border-border bg-background px-4 py-3 text-sm focus:border-gold focus:outline-none"
                      placeholder="Vrsta tepiha / nameštaja, dimenzije, dodatne informacije…"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase tracking-[0.3em] text-stone">
                      Slike (opciono)
                    </label>
                    <input
                      type="file"
                      multiple
                      className="mt-2 block w-full text-sm text-muted-foreground file:mr-3 file:rounded-full file:border-0 file:bg-foreground file:px-4 file:py-2 file:text-xs file:uppercase file:tracking-[0.2em] file:text-background"
                    />
                    <p className="mt-2 text-xs text-muted-foreground">
                      Najbrža procena: pošaljite slike direktno na Viber ili WhatsApp.
                    </p>
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-foreground px-8 py-4 text-xs font-medium uppercase tracking-[0.2em] text-background transition-all hover:gold-glow"
                  >
                    <Send className="h-4 w-4 text-gold" />
                    Pošalji upit
                  </button>
                </div>
              )}
            </form>
          </Reveal>
        </div>
      </section>

      {/* Map */}
      <section id="mapa" className="bg-background py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <div className="mb-10 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
              <div>
                <div className="mb-3 inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.35em] text-stone">
                  <span className="h-px w-10 bg-gold" /> Servisna zona
                </div>
                <h2 className="font-display text-3xl md:text-4xl">
                  Pokrivamo <span className="italic gold-text">ceo Beograd.</span>
                </h2>
              </div>
              <p className="max-w-md text-sm text-muted-foreground">
                Novi Beograd, Zemun, Vračar, Voždovac, Banovo brdo, Dorćol, Zvezdara, Palilula, Rakovica, Čukarica — i okolna mesta po dogovoru.
              </p>
            </div>
          </Reveal>
          <Reveal>
            <div className="overflow-hidden rounded-sm border border-border luxe-shadow">
              <iframe
                src="https://www.google.com/maps?q=Beograd&output=embed"
                width="100%"
                height="460"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Tepih Servis Top — Beograd"
                style={{ border: 0 }}
              />
            </div>
          </Reveal>
        </div>
      </section>

      <ServiceFAQ items={FAQS} heading="Brza" headingAccent="pitanja." />
      <FinalCTA />
    </>
  );
}

function Field({
  label,
  name,
  type = "text",
}: {
  label: string;
  name: string;
  type?: string;
}) {
  return (
    <div>
      <label className="text-[10px] uppercase tracking-[0.3em] text-stone">{label}</label>
      <input
        type={type}
        name={name}
        className="mt-2 w-full rounded-sm border border-border bg-background px-4 py-3 text-sm focus:border-gold focus:outline-none"
      />
    </div>
  );
}

function SelectField({
  label,
  name,
  options,
}: {
  label: string;
  name: string;
  options: string[];
}) {
  return (
    <div>
      <label className="text-[10px] uppercase tracking-[0.3em] text-stone">{label}</label>
      <select
        name={name}
        className="mt-2 w-full rounded-sm border border-border bg-background px-4 py-3 text-sm focus:border-gold focus:outline-none"
        defaultValue=""
      >
        <option value="" disabled>
          Izaberite uslugu…
        </option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}
