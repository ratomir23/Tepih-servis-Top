import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { FinalCTA } from "@/components/site/FinalCTA";
import { ServiceFAQ } from "@/components/site/ServiceFAQ";
import { Phone, MessageCircle, ArrowUpRight } from "lucide-react";
import img from "@/assets/gallery-6.jpg";

export const Route = createFileRoute("/cenovnik")({
  head: () => ({
    meta: [
      { title: "Cenovnik pranja tepiha Beograd | Tepih Servis Top" },
      { name: "description", content: "Pogledajte cenovnik za pranje tepiha, dubinsko čišćenje nameštaja, opšivanje, izradu resa i dostavu u Beogradu." },
      { property: "og:title", content: "Cenovnik pranja tepiha Beograd | Tepih Servis Top" },
      { property: "og:description", content: "Cena zavisi od dimenzije, materijala i vrste usluge — pošaljite slike za tačnu procenu." },
      { property: "og:image", content: img },
    ],
    links: [{ rel: "canonical", href: "https://tepihservistop.rs/cenovnik" }],
  }),
  component: Page,
});

interface Row {
  name: string;
  unit: string;
  price: string;
}
interface Group {
  title: string;
  note?: string;
  rows: Row[];
}

const GROUPS: Group[] = [
  {
    title: "Pranje tepiha",
    note: "Cena se formira po m² i vrsti tepiha. Za deblje i ručno rađene tepihe primenjuje se posebna tarifa.",
    rows: [
      { name: "Bazensko pranje — sintetika", unit: "po m²", price: "od 250 RSD" },
      { name: "Bazensko pranje — vuna", unit: "po m²", price: "od 350 RSD" },
      { name: "Antivirusni tretman (dodatak)", unit: "po m²", price: "od 80 RSD" },
      { name: "Ručno rađeni i osetljivi tepisi", unit: "po m²", price: "po dogovoru" },
    ],
  },
  {
    title: "Dubinsko čišćenje nameštaja",
    note: "Dolazak na adresu u Beogradu uključen. Cena zavisi od veličine i tipa garniture.",
    rows: [
      { name: "Dvosed", unit: "po komadu", price: "od 3.500 RSD" },
      { name: "Trosed", unit: "po komadu", price: "od 4.500 RSD" },
      { name: "Ugaona garnitura", unit: "po komadu", price: "od 6.500 RSD" },
      { name: "Fotelja / stolica", unit: "po komadu", price: "od 1.200 RSD" },
      { name: "Dušek (jednokrevetni / bračni)", unit: "po komadu", price: "od 2.500 RSD" },
    ],
  },
  {
    title: "Opšivanje i obrada ivica",
    rows: [
      { name: "Opšivanje ivice — standard", unit: "po m'", price: "od 350 RSD" },
      { name: "Opšivanje — ojačano (deblji tepisi)", unit: "po m'", price: "od 500 RSD" },
      { name: "Prekrajanje / skraćivanje tepiha", unit: "po komadu", price: "po dogovoru" },
    ],
  },
  {
    title: "Izrada novih resa",
    rows: [
      { name: "Pamučne rese", unit: "po m'", price: "od 600 RSD" },
      { name: "Vunene rese", unit: "po m'", price: "od 900 RSD" },
      { name: "Svilene rese", unit: "po m'", price: "po dogovoru" },
    ],
  },
  {
    title: "Dostava i preuzimanje",
    rows: [
      { name: "Beograd — uže područje", unit: "u oba pravca", price: "besplatno" },
      { name: "Beograd — šire područje", unit: "u oba pravca", price: "od 800 RSD" },
      { name: "Hitno preuzimanje (do 24h)", unit: "po dogovoru", price: "po dogovoru" },
    ],
  },
];

const FAQS = [
  { q: "Da li je cena fiksna?", a: "Cene u tabeli su orijentacione. Konačna cena zavisi od dimenzije, materijala i stanja tepiha ili nameštaja." },
  { q: "Kako dobiti tačnu procenu?", a: "Pošaljite fotografije i približne dimenzije na Viber ili WhatsApp — vraćamo se sa procenom u kratkom roku." },
  { q: "Da li postoji popust za veće količine?", a: "Da, za više tepiha ili kombinaciju usluga dogovaramo posebnu cenu." },
  { q: "Kako se plaća?", a: "Gotovinski pri dostavi ili uplatom — kako vam odgovara." },
];

function Page() {
  return (
    <>
      <PageHero
        eyebrow="Cenovnik"
        title="Transparentne cene,"
        titleAccent="bez iznenađenja."
        lead="Cena zavisi od dimenzije, materijala i vrste usluge. Za najbržu procenu pošaljite slike ili dimenzije na Viber."
        image={img}
        badges={["Procena bez obaveze", "Bez skrivenih troškova", "Popust na više komada", "Gotovina ili uplata"]}
      />

      <section className="bg-background py-24 lg:py-32">
        <div className="mx-auto max-w-5xl px-6 lg:px-10">
          <div className="space-y-12">
            {GROUPS.map((g, i) => (
              <Reveal key={g.title} delay={i * 60}>
                <div className="rounded-sm border border-border bg-card p-6 md:p-10">
                  <div className="mb-6 flex items-end justify-between gap-4">
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.3em] text-gold">
                        {String(i + 1).padStart(2, "0")} · Cenovnik
                      </div>
                      <h2 className="mt-2 font-display text-3xl md:text-4xl">{g.title}</h2>
                    </div>
                  </div>
                  <div className="divide-y divide-border border-y border-border">
                    {g.rows.map((r) => (
                      <div
                        key={r.name}
                        className="flex flex-col gap-1 py-4 md:flex-row md:items-center md:justify-between"
                      >
                        <div>
                          <div className="text-base">{r.name}</div>
                          <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                            {r.unit}
                          </div>
                        </div>
                        <div className="font-display text-xl text-foreground md:text-2xl">
                          {r.price}
                        </div>
                      </div>
                    ))}
                  </div>
                  {g.note && (
                    <p className="mt-6 text-sm text-muted-foreground">{g.note}</p>
                  )}
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-14 rounded-sm border border-gold/40 bg-cream p-8 text-center md:p-12">
              <h3 className="font-display text-2xl md:text-3xl">
                Pošaljite slike za <span className="italic gold-text">tačnu procenu</span>
              </h3>
              <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
                Najbrži način do konkretne cene — fotografije i dimenzije, mi vam vraćamo procenu.
              </p>
              <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a
                  href="viber://chat?number=%2B381600000000"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-7 py-4 text-xs font-medium uppercase tracking-[0.2em] text-background transition-all hover:gold-glow"
                >
                  <MessageCircle className="h-4 w-4 text-gold" />
                  Pošalji slike na Viber
                </a>
                <a
                  href="tel:+381600000000"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-7 py-4 text-xs font-medium uppercase tracking-[0.2em] text-foreground transition-all hover:border-gold"
                >
                  <Phone className="h-4 w-4 text-gold" />
                  Pozovi nas
                </a>
                <Link
                  to="/kontakt"
                  className="inline-flex items-center justify-center gap-2 px-2 py-4 text-xs font-medium uppercase tracking-[0.2em] text-foreground"
                >
                  Kontakt forma
                  <ArrowUpRight className="h-4 w-4 text-gold" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <ServiceFAQ items={FAQS} heading="Pitanja o" headingAccent="cenovniku." />
      <FinalCTA />
    </>
  );
}
