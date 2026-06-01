import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { ContentSections } from "@/components/site/ContentSections";
import { ServiceFAQ } from "@/components/site/ServiceFAQ";
import { BeforeAfter } from "@/components/site/BeforeAfter";
import { FinalCTA } from "@/components/site/FinalCTA";
import { RelatedServices } from "@/components/site/RelatedServices";
import process from "@/assets/process.jpg";

export const Route = createFileRoute("/bazensko-pranje-tepiha")({
  head: () => ({
    meta: [
      { title: "Bazensko pranje tepiha Beograd | Pranje do bistre kapi | Tepih Servis Top" },
      {
        name: "description",
        content:
          "Bazensko pranje tepiha u Beogradu sa pranjem obe strane, ispiranjem do bistre vode, sušenjem i dostavom na adresu.",
      },
      { property: "og:title", content: "Bazensko pranje tepiha Beograd | Tepih Servis Top" },
      { property: "og:description", content: "Pranje obe strane tepiha, ispiranje do bistre kapi, komora za sušenje i dostava." },
      { property: "og:image", content: process },
    ],
    links: [{ rel: "canonical", href: "https://tepihservistop.rs/bazensko-pranje-tepiha" }],
  }),
  component: Page,
});

const FAQS = [
  { q: "Šta je bazensko pranje tepiha?", a: "Tepih se pere uronjen u bazenu sa obe strane, čime se uklanjaju i nečistoće duboko u vlaknima koje se ne mogu izvući površinskim pranjem." },
  { q: "Koliko traje proces?", a: "U proseku 2–4 dana, u zavisnosti od debljine tepiha i uslova sušenja u komori." },
  { q: "Da li je bezbedno za vunene tepihe?", a: "Da. Pre pranja procenjujemo materijal i biramo odgovarajuću temperaturu i sredstva." },
  { q: "Da li dolazite po tepih?", a: "Da, organizujemo preuzimanje i dostavu u celom Beogradu." },
];

function Page() {
  return (
    <>
      <PageHero
        eyebrow="Bazensko pranje · Beograd"
        title="Bazensko pranje tepiha"
        titleAccent="do bistre kapi."
        lead="Temeljno pranje celog tepiha, sa obe strane, uz ispiranje do bistre vode i kontrolu kvaliteta pre vraćanja na adresu."
        image={process}
        badges={["Pranje obe strane", "Ispiranje do bistre vode", "Komora za sušenje", "Higijensko pakovanje"]}
      />

      <ContentSections
        eyebrow="Metoda"
        heading="Zašto bazensko pranje"
        headingAccent="daje bolji rezultat?"
        intro="Ne pere se samo površina — ceo tepih se tretira u kontrolisanim uslovima. Posebno važno za deblje tepihe i tepihe sa dužom dlakom."
        blocks={[
          { title: "Pranje obe strane tepiha", body: "Donja strana akumulira finu prašinu i nečistoću godinama. Bazensko pranje obrađuje obe strane podjednako temeljno." },
          { title: "Ispiranje do bistre kapi", body: "Ispiranje se vrši sve dok voda koja izlazi iz tepiha ne bude potpuno bistra — to je naš standard završetka pranja." },
          { title: "Komora za sušenje", body: "Kontrolisana temperatura i protok vazduha sprečavaju deformacije i mirise vlage. Tepih se vraća potpuno suv." },
          { title: "Higijensko pakovanje", body: "Pre dostave svaki tepih se pakuje uredno i zaštićeno, spreman za direktno postavljanje u prostoru." },
        ]}
      />

      <BeforeAfter />

      <ContentSections
        variant="cream"
        eyebrow="Za koga"
        heading="Idealno za domove,"
        headingAccent="apartmane i poslovne prostore."
        blocks={[
          { title: "Stanovi i kuće", body: "Tepisi u dnevnim sobama, spavaćim sobama i hodnicima — vraćamo ih u stanju kao da su novi." },
          { title: "Apartmani i hoteli", body: "Brz turnover između gostiju uz kontrolisan kvalitet i higijenski standard." },
          { title: "Kancelarije", body: "Tepisi u zonama sa velikim prometom traže redovan tretman — organizovano i bez prekida rada." },
          { title: "Vunjeni i ručno rađeni", body: "Pažljiv pristup osetljivim materijalima — biramo metodu prema vrsti tepiha." },
        ]}
      />

      <ServiceFAQ items={FAQS} />
      <RelatedServices exclude="/bazensko-pranje-tepiha" />
      <FinalCTA />
    </>
  );
}
