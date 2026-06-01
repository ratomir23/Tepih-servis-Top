import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { ContentSections } from "@/components/site/ContentSections";
import { ServiceFAQ } from "@/components/site/ServiceFAQ";
import { FinalCTA } from "@/components/site/FinalCTA";
import { RelatedServices } from "@/components/site/RelatedServices";
import img from "@/assets/gallery-3.jpg";

export const Route = createFileRoute("/izrada-novih-resa-tepiha")({
  head: () => ({
    meta: [
      { title: "Izrada novih resa tepiha Beograd | Zamena resa na tepihu" },
      { name: "description", content: "Izrada i zamena novih resa na tepisima u Beogradu. Pamučne, vunene i svilene rese za lepši izgled tepiha." },
      { property: "og:title", content: "Izrada novih resa tepiha Beograd | Tepih Servis Top" },
      { property: "og:description", content: "Pamučne, vunene i svilene rese — za mašinske i ručno rađene tepihe." },
      { property: "og:image", content: img },
    ],
    links: [{ rel: "canonical", href: "https://tepihservistop.rs/izrada-novih-resa-tepiha" }],
  }),
  component: Page,
});

const FAQS = [
  { q: "Koje materijale resa nudite?", a: "Pamučne, vunene i svilene rese — biramo zajedno najprikladniji materijal za vaš tepih." },
  { q: "Koliko traje izrada?", a: "U proseku 2–4 dana, u zavisnosti od dužine i materijala resa." },
  { q: "Da li radite za ručno tkane tepihe?", a: "Da, sa posebnom pažnjom prema strukturi i originalnim resama." },
  { q: "Možete li samo oprati postojeće rese?", a: "U nekim slučajevima da. Ako su rese previše oštećene, preporučujemo zamenu." },
];

function Page() {
  return (
    <>
      <PageHero
        eyebrow="Detalji tepiha · Beograd"
        title="Izrada novih"
        titleAccent="resa tepiha."
        lead="Rese su detalj koji tepihu vraća karakter, urednost i osećaj novog izgleda."
        image={img}
        badges={["Pamučne rese", "Vunene rese", "Svilene rese", "Ručna izrada"]}
      />

      <ContentSections
        eyebrow="Kada zameniti"
        heading="Mali detalj sa"
        headingAccent="velikim efektom."
        blocks={[
          { title: "Iskrzane ili oštećene rese", body: "Rese su prvi deo tepiha koji pokazuje znake habanja — zamena vraća kompletan utisak." },
          { title: "Pamučne, vunene, svilene", body: "Materijal biramo prema tepihu i njegovoj nameni — od svakodnevnih do reprezentativnih komada." },
          { title: "Mašinski i ručno rađeni tepisi", body: "Tehnika izrade prilagođena je svakoj vrsti tepiha — bez kompromisa u kvalitetu." },
          { title: "Kada se ne mogu samo oprati", body: "Ako su rese pukle, izgubile boju ili dužinu — zamena je trajnije rešenje od ponovnog pranja." },
        ]}
      />

      <ContentSections
        variant="cream"
        eyebrow="Pre i posle"
        heading="Tepih dobija"
        headingAccent="novi izgled."
        blocks={[
          { title: "Vraćen karakter", body: "Nove rese vraćaju tepihu originalni dizajn i prepoznatljiv izgled." },
          { title: "Urednost ivica", body: "Sa novim resama tepih izgleda uredno i kompletno — kao da je upravo donet." },
          { title: "Duži vek tepiha", body: "Zamena resa štiti samu strukturu tepiha i sprečava dalje habanje ivica." },
          { title: "Brza procena", body: "Pošaljite fotografiju resa i dimenzije tepiha — vraćamo se sa procenom u kratkom roku." },
        ]}
      />

      <ServiceFAQ items={FAQS} />
      <RelatedServices exclude="/izrada-novih-resa-tepiha" />
      <FinalCTA />
    </>
  );
}
