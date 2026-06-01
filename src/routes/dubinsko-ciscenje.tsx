import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { ContentSections } from "@/components/site/ContentSections";
import { ServiceFAQ } from "@/components/site/ServiceFAQ";
import { BeforeAfter } from "@/components/site/BeforeAfter";
import { FinalCTA } from "@/components/site/FinalCTA";
import { RelatedServices } from "@/components/site/RelatedServices";
import img from "@/assets/service-sofa.jpg";

export const Route = createFileRoute("/dubinsko-ciscenje")({
  head: () => ({
    meta: [
      { title: "Dubinsko čišćenje nameštaja Beograd | Ugaone garniture i dušeci" },
      { name: "description", content: "Dubinsko čišćenje nameštaja, ugaonih garnitura, stolica, dušeka i tapaciranih površina u Beogradu. Brz dogovor i dolazak na adresu." },
      { property: "og:title", content: "Dubinsko čišćenje nameštaja Beograd | Tepih Servis Top" },
      { property: "og:description", content: "Ugaone garniture, fotelje, stolice i dušeci — kao novi." },
      { property: "og:image", content: img },
    ],
    links: [{ rel: "canonical", href: "https://tepihservistop.rs/dubinsko-ciscenje" }],
  }),
  component: Page,
});

const FAQS = [
  { q: "Da li dolazite na adresu?", a: "Da, dubinsko čišćenje nameštaja se vrši kod vas — bez transporta i prekida korišćenja." },
  { q: "Koliko traje sušenje?", a: "U proseku 2–6 sati, u zavisnosti od materijala i protoka vazduha u prostoriji." },
  { q: "Da li uklanjate mrlje?", a: "Tretiramo svakodnevne mrlje i mirise. Stare i upijene mrlje procenjujemo na licu mesta." },
  { q: "Koliko često se preporučuje?", a: "Za većinu domaćinstava jednom godišnje, za garniture sa intenzivnim korišćenjem 2 puta godišnje." },
];

function Page() {
  return (
    <>
      <PageHero
        eyebrow="Dubinsko čišćenje · Beograd"
        title="Dubinsko čišćenje"
        titleAccent="nameštaja."
        lead="Ugaone garniture, stolice, fotelje i dušeci ponovo mogu izgledati sveže, uredno i prijatno za korišćenje."
        image={img}
        badges={["Dolazak na adresu", "Polu-suvi tretman", "Bez agresivne hemije", "Sušenje 2–6h"]}
      />

      <ContentSections
        eyebrow="Šta čistimo"
        heading="Za sve tipove"
        headingAccent="tapaciranog nameštaja."
        blocks={[
          { title: "Ugaone garniture i trosedi", body: "Velike i osetljive garniture pristupamo postupkom prilagođenim materijalu i šivu." },
          { title: "Fotelje i stolice", body: "Trpezarijske stolice, kancelarijske stolice, fotelje — temeljno tretirane bez deformacija." },
          { title: "Dušeci", body: "Higijena spavaće sobe na najvišem nivou — uklanjanje prašine, mrlja i mirisa." },
          { title: "Tapacirane površine", body: "Tabore, stolice za bar, klupe i ostali tapacirani komadi nameštaja." },
        ]}
      />

      <BeforeAfter />

      <ContentSections
        variant="cream"
        eyebrow="Pristup"
        heading="Polu-suvo dubinsko"
        headingAccent="čišćenje."
        intro="Tehnika koja kombinuje učinak vode i ekstrakcije sa kratkim vremenom sušenja — namešaj je brzo ponovo upotrebljiv."
        blocks={[
          { title: "Uklanjanje mirisa", body: "Mirisi ljubimaca, hrane i svakodnevne upotrebe — uklanjaju se zajedno sa nečistoćom u vlaknima." },
          { title: "Za stanove i kancelarije", body: "Brz dogovor, jasan termin i organizovan dolazak ekipe — bez ometanja vašeg ritma." },
          { title: "Apartmani i ugostiteljstvo", body: "Periodični tretman za prostore sa stalnim prometom gostiju i sezonskim potrebama." },
          { title: "Lokali i sale", body: "Konferencijski prostori, sale za venčanja i ugostiteljski lokali — uvek spremni." },
        ]}
      />

      <ServiceFAQ items={FAQS} />
      <RelatedServices exclude="/dubinsko-ciscenje" />
      <FinalCTA />
    </>
  );
}
