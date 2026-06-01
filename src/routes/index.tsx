import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/site/Hero";
import { HowItWorks } from "@/components/site/HowItWorks";
import { Services } from "@/components/site/Services";
import { TopMethod } from "@/components/site/TopMethod";
import { BeforeAfter } from "@/components/site/BeforeAfter";
import { Health } from "@/components/site/Health";
import { Gallery } from "@/components/site/Gallery";
import { WhyTop } from "@/components/site/WhyTop";
import { Pricing } from "@/components/site/Pricing";
import { FAQ } from "@/components/site/FAQ";
import { FinalCTA } from "@/components/site/FinalCTA";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Tepih servis Beograd | Pranje tepiha i nameštaja | Tepih Servis Top" },
      {
        name: "description",
        content:
          "Profesionalno bazensko i dubinsko pranje tepiha i nameštaja u Beogradu. Besplatno preuzimanje i dostava na adresu. Pozovite odmah.",
      },
      {
        property: "og:title",
        content: "Tepih servis Beograd | Pranje tepiha i nameštaja | Tepih Servis Top",
      },
      {
        property: "og:description",
        content:
          "Profesionalno bazensko i dubinsko pranje tepiha i nameštaja u Beogradu — sa preuzimanjem i dostavom.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "keywords",
        content:
          "tepih servis Beograd, pranje tepiha Beograd, bazensko pranje tepiha, dubinsko pranje nameštaja, pranje ugaonih garnitura, pranje dušeka, opšivanje tepiha, izrada resa, tepih servis Zemun, tepih servis Novi Beograd, tepih servis Voždovac, tepih servis Vračar",
      },
    ],
    links: [
      { rel: "canonical", href: "https://tepihservistop.rs/" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Inter:wght@300;400;500;600&display=swap",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <Services />
      <TopMethod />
      <BeforeAfter />
      <Health />
      <Gallery />
      <WhyTop />
      <Pricing />
      <FAQ />
      <FinalCTA />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: "Tepih Servis Top",
            description:
              "Profesionalno bazensko i dubinsko pranje tepiha i nameštaja u Beogradu, sa preuzimanjem i dostavom.",
            telephone: "+381600000000",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Beograd",
              addressCountry: "RS",
            },
            areaServed: "Beograd",
            openingHours: "Mo-Sa 08:00-20:00",
            url: "https://tepihservistop.rs/",
          }),
        }}
      />
    </>
  );
}
