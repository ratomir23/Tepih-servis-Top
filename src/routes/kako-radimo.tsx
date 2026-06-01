import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { TopMethod } from "@/components/site/TopMethod";
import { ContentSections } from "@/components/site/ContentSections";
import { FinalCTA } from "@/components/site/FinalCTA";
import { RelatedServices } from "@/components/site/RelatedServices";
import img from "@/assets/process.jpg";

export const Route = createFileRoute("/kako-radimo")({
  head: () => ({
    meta: [
      { title: "Kako radimo | Tepih Servis Top Beograd" },
      { name: "description", content: "Pogledajte proces pranja tepiha: preuzimanje, pregled, pranje, ispiranje do bistre vode, sušenje, pakovanje i dostava." },
      { property: "og:title", content: "Kako radimo | Tepih Servis Top Beograd" },
      { property: "og:description", content: "TOP metoda pranja — premium tehnički proces za savršen rezultat." },
      { property: "og:image", content: img },
    ],
    links: [{ rel: "canonical", href: "https://tepihservistop.rs/kako-radimo" }],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero
        eyebrow="Proces · TOP metoda"
        title="Kako"
        titleAccent="radimo?"
        lead="Proces je organizovan tako da vi imate što manje obaveza, a tepih dobije maksimalno pažljiv tretman."
        image={img}
        badges={["Bez cimanja", "Jasna komunikacija", "Kontrola kvaliteta", "Dostava na adresu"]}
      />

      <TopMethod />

      <ContentSections
        variant="cream"
        eyebrow="Standardi"
        heading="Detalji koji prave"
        headingAccent="razliku."
        blocks={[
          { title: "Zašto obostrano pranje", body: "Nečistoća se taloži i sa donje strane tepiha. Bez obostranog tretmana, polovina tepiha ostaje neoprana." },
          { title: "Zašto ispiranje do bistre kapi", body: "Voda koja izlazi iz tepiha mora biti bistra. Tek tada je ispiranje stvarno završeno — to je naš jasan standard." },
          { title: "Komora za sušenje", body: "Kontrolisana temperatura i protok vazduha — bez deformacija, bez mirisa vlage, bez rizika." },
          { title: "Higijensko pakovanje", body: "Tepih se pakuje uredno i zaštićeno, spreman da se rastvori i postavi direktno u prostoru." },
        ]}
      />

      <ContentSections
        eyebrow="Bez cimanja"
        heading="Vi pozovete."
        headingAccent="Sve ostalo radimo mi."
        intro="Naš zadatak je da vam ne komplikujemo dan. Vi javite — mi dolazimo, preuzimamo, peremo, sušimo, pakujemo i vraćamo."
        blocks={[
          { title: "Dogovor termina", body: "Kratak razgovor i jasan termin preuzimanja — bez čekanja po ceo dan." },
          { title: "Preuzimanje na adresi", body: "Naš tim dolazi na vašu adresu — bez vašeg podizanja i transporta." },
          { title: "Obaveštenje o završetku", body: "Javljamo vam kad je tepih spreman i dogovaramo termin dostave." },
          { title: "Dostava i postavljanje", body: "Vraćamo tepih upakovan i postavljen — vi samo uživate u rezultatu." },
        ]}
      />

      <RelatedServices exclude="/kako-radimo" />
      <FinalCTA />
    </>
  );
}
