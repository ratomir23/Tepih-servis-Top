import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { ContentSections } from "@/components/site/ContentSections";
import { WhyTop } from "@/components/site/WhyTop";
import { FinalCTA } from "@/components/site/FinalCTA";
import { RelatedServices } from "@/components/site/RelatedServices";
import img from "@/assets/gallery-1.jpg";

export const Route = createFileRoute("/o-nama")({
  head: () => ({
    meta: [
      { title: "O nama | Tepih Servis Top Beograd" },
      { name: "description", content: "Tepih Servis Top je profesionalni servis za pranje tepiha i dubinsko čišćenje nameštaja u Beogradu, sa fokusom na kvalitet, poverenje i organizovanu uslugu." },
      { property: "og:title", content: "O nama | Tepih Servis Top Beograd" },
      { property: "og:description", content: "Premium pristup svakoj porudžbini — pažljiv odnos prema materijalima i jasne procedure." },
      { property: "og:image", content: img },
    ],
    links: [{ rel: "canonical", href: "https://tepihservistop.rs/o-nama" }],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero
        eyebrow="O nama"
        title="Više od pranja"
        titleAccent="tepiha."
        lead="Naš posao nije samo pranje tepiha. Naš posao je da vaš dom ponovo izgleda čistije, svežije i urednije — bez vašeg cimanja."
        image={img}
        badges={["Premium pristup", "Pažljiv prema materijalima", "Jasna komunikacija", "Kontrola kvaliteta"]}
      />

      <ContentSections
        eyebrow="Ko smo"
        heading="Servis tepiha"
        headingAccent="koji se ponaša kao premium brend."
        intro="Verujemo da kvalitet usluge nije samo rezultat pranja — već i način na koji komuniciramo, dolazimo, organizujemo i pakujemo."
        blocks={[
          { title: "Premium pristup", body: "Svaka porudžbina dobija ozbiljan tretman — od prvog poziva do dostave. Bez improvizacije." },
          { title: "Pažljiv odnos prema materijalima", body: "Vunjeni, ručno rađeni, svilenkasti, sintetički — svaki tepih dobija metodu prilagođenu njemu." },
          { title: "Za stanove, kuće i firme", body: "Radimo za privatne klijente, kancelarije, hotele i apartmane — uvek po istom standardu." },
          { title: "Odgovornost i kontrola kvaliteta", body: "Svaki tepih prolazi proveru pre vraćanja. Ne ostavljamo ništa nasumično." },
        ]}
      />

      <WhyTop />

      <ContentSections
        variant="cream"
        eyebrow="Naš pristup"
        heading="Zašto nas"
        headingAccent="biraju iznova."
        blocks={[
          { title: "Profesionalna oprema", body: "Bazenski sistemi, komore za sušenje, profesionalna ekstrakcija — investicija u vaš rezultat." },
          { title: "Jasna komunikacija", body: "Brz odgovor, jasan termin, transparentna procena — nema čekanja i nagađanja." },
          { title: "Organizovano preuzimanje", body: "Ekipa stiže u dogovorenom terminu, sa opremom i pakovanjem — bez vašeg angažovanja." },
          { title: "Odgovoran odnos prema tepisima", body: "Vaš tepih nije anonimni komad u gomili — tretiramo ga kao sopstveni." },
        ]}
      />

      <RelatedServices exclude="/o-nama" />
      <FinalCTA />
    </>
  );
}
