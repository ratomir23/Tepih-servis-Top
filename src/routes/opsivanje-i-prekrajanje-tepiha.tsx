import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { ContentSections } from "@/components/site/ContentSections";
import { ServiceFAQ } from "@/components/site/ServiceFAQ";
import { FinalCTA } from "@/components/site/FinalCTA";
import { RelatedServices } from "@/components/site/RelatedServices";
import img from "@/assets/gallery-5.jpg";

export const Route = createFileRoute("/opsivanje-i-prekrajanje-tepiha")({
  head: () => ({
    meta: [
      { title: "Opšivanje i prekrajanje tepiha Beograd | Obrada ivica tepiha" },
      { name: "description", content: "Opšivanje ivica, ojačavanje, skraćivanje i prekrajanje tepiha u Beogradu. Precizna obrada za lepši izgled i duže trajanje." },
      { property: "og:title", content: "Opšivanje i prekrajanje tepiha Beograd | Tepih Servis Top" },
      { property: "og:description", content: "Profesionalna obrada ivica i prilagođavanje dimenzija tepiha." },
      { property: "og:image", content: img },
    ],
    links: [{ rel: "canonical", href: "https://tepihservistop.rs/opsivanje-i-prekrajanje-tepiha" }],
  }),
  component: Page,
});

const FAQS = [
  { q: "Koliko boja je dostupno?", a: "Široka paleta boja za opšivanje — biramo zajedno najbliži ton tepihu ili kontrast po želji." },
  { q: "Da li opšivate ručno rađene tepihe?", a: "Da, koristimo ojačano opšivanje za deblje i ručno rađene tepihe." },
  { q: "Koliko traje izrada?", a: "U proseku 1–3 dana, u zavisnosti od dužine ivice i složenosti." },
  { q: "Možete li skratiti tepih?", a: "Da, prekrajanje i skraćivanje tepiha radimo precizno, sa novom obradom ivice." },
];

function Page() {
  return (
    <>
      <PageHero
        eyebrow="Obrada tepiha · Beograd"
        title="Opšivanje i prekrajanje"
        titleAccent="tepiha."
        lead="Oštećene ivice, iskrzani krajevi ili tepih koji ne odgovara prostoru mogu se profesionalno srediti."
        image={img}
        badges={["Boja po izboru", "Ojačano opšivanje", "Prekrajanje po meri", "Dolazak po tepih"]}
      />

      <ContentSections
        eyebrow="Kada je potrebno"
        heading="Detalji koji vraćaju"
        headingAccent="izgled novog tepiha."
        blocks={[
          { title: "Iskrzane ivice", body: "Vremenom se tkanje na ivicama otpušta — opšivanje produžava život tepiha i sprečava dalja oštećenja." },
          { title: "Boja po izboru", body: "Široka paleta tonova — od neutralnih do upadljivih akcenata. Birate boju koja najbolje pristaje vašem prostoru." },
          { title: "Ojačano opšivanje", body: "Za deblje i ručno rađene tepihe koristimo posebnu tehniku za maksimalnu izdržljivost." },
          { title: "Prekrajanje i skraćivanje", body: "Prilagođavamo dimenzije tepiha vašem prostoru — sa novom precizno opšivenom ivicom." },
        ]}
      />

      <ContentSections
        variant="cream"
        eyebrow="Rezultat"
        heading="Tepih prilagođen"
        headingAccent="vašem prostoru."
        blocks={[
          { title: "Precizna obrada", body: "Svaka ivica se obradjuje pažljivo, sa kontrolom kvaliteta po celoj dužini." },
          { title: "Duže trajanje", body: "Profesionalno opšivanje produžava život tepiha i čuva njegovu strukturu godinama." },
          { title: "Kompletan servis", body: "Po želji kombinujemo opšivanje sa pranjem — tepih se vraća potpuno obnovljen." },
          { title: "Pošaljite slike", body: "Najbrža procena: pošaljite fotografiju ivice tepiha i dimenzije na Viber." },
        ]}
      />

      <ServiceFAQ items={FAQS} />
      <RelatedServices exclude="/opsivanje-i-prekrajanje-tepiha" />
      <FinalCTA />
    </>
  );
}
