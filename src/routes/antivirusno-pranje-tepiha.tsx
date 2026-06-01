import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { ContentSections } from "@/components/site/ContentSections";
import { ServiceFAQ } from "@/components/site/ServiceFAQ";
import { FinalCTA } from "@/components/site/FinalCTA";
import { RelatedServices } from "@/components/site/RelatedServices";
import img from "@/assets/gallery-2.jpg";

export const Route = createFileRoute("/antivirusno-pranje-tepiha")({
  head: () => ({
    meta: [
      { title: "Antivirusno pranje tepiha Beograd | Higijensko pranje tepiha | Tepih Servis Top" },
      { name: "description", content: "Antivirusno i higijensko pranje tepiha u Beogradu. Uklanjanje prašine, neprijatnih mirisa i dubinskih nečistoća uz bezbedna sredstva." },
      { property: "og:title", content: "Antivirusno pranje tepiha Beograd | Tepih Servis Top" },
      { property: "og:description", content: "Higijenski tretman za tepihe — bezbedan za domove sa decom i ljubimcima." },
      { property: "og:image", content: img },
    ],
    links: [{ rel: "canonical", href: "https://tepihservistop.rs/antivirusno-pranje-tepiha" }],
  }),
  component: Page,
});

const FAQS = [
  { q: "Da li je tretman bezbedan za decu i ljubimce?", a: "Da, koristimo sredstva pažljivo izabrana za upotrebu u domovima sa decom i kućnim ljubimcima." },
  { q: "Kada se preporučuje antivirusno pranje?", a: "Posle dužeg perioda bez čišćenja, nakon bolesti u kući, kod alergija ili kao redovna periodična higijena." },
  { q: "Da li ostaje miris posle pranja?", a: "Ne. Posle ispiranja i sušenja tepih je svež i bez tragova hemije." },
  { q: "Koliko često je dovoljno?", a: "Za većinu domova jednom godišnje, za domove sa ljubimcima ili alergijama češće." },
];

function Page() {
  return (
    <>
      <PageHero
        eyebrow="Higijenski tretman · Beograd"
        title="Antivirusno pranje"
        titleAccent="tepiha."
        lead="Za tepihe koji ne treba samo da izgledaju čisto, već da budu temeljno higijenski tretirani."
        image={img}
        badges={["Bezbedno za decu", "Bezbedno za ljubimce", "Bez agresivne hemije", "Svež završetak"]}
      />

      <ContentSections
        eyebrow="Šta tepih zadržava"
        heading="Šta se zadržava"
        headingAccent="u tepihu?"
        intro="Tepih je velika filterska površina u domu — vremenom skuplja sve što se taloži u prostoru."
        blocks={[
          { title: "Prašina i sitne čestice", body: "Akumuliraju se u vlaknima i ne uklanjaju se u potpunosti običnim usisavanjem." },
          { title: "Grinje i alergeni", body: "Tipičan uzrok alergijskih reakcija, posebno u spavaćim sobama i dečjim sobama." },
          { title: "Neprijatni mirisi", body: "Mirisi hrane, ljubimaca i vlage se zadržavaju u dubljim slojevima tepiha." },
          { title: "Bakterije iz svakodnevice", body: "Tepih u zonama sa velikim prometom skuplja nečistoće sa obuće i ruku." },
        ]}
      />

      <ContentSections
        variant="cream"
        eyebrow="Pristup"
        heading="Higijenski tretman bez"
        headingAccent="agresivnog tona."
        blocks={[
          { title: "Bezbedan pristup materijalima", body: "Sredstva i temperatura biramo prema vrsti tepiha — bez rizika od oštećenja vlakana ili boje." },
          { title: "Za domove sa decom", body: "Dečje sobe i sobe za igru tretiramo posebno pažljivo — bez ostataka hemije nakon sušenja." },
          { title: "Za domove sa ljubimcima", body: "Tretman koji uklanja mirise i alergene koje životinje ostavljaju u vlaknima." },
          { title: "Kada preporučujemo", body: "Posle dužeg perioda bez čišćenja, nakon bolesti, kod alergija — ili kao redovna godišnja higijena." },
        ]}
      />

      <ServiceFAQ items={FAQS} />
      <RelatedServices exclude="/antivirusno-pranje-tepiha" />
      <FinalCTA />
    </>
  );
}
