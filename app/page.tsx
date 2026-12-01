import { ContactBand } from "@/components/home/contact-band";
import { Hero } from "@/components/home/hero";
import { Method } from "@/components/home/method";
import { Offer } from "@/components/home/offer";
import { Team } from "@/components/home/team";
import { Work } from "@/components/home/work";
import { address, phone, seo, siteUrl, studioName, team } from "@/content/site";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: `${studioName}.`,
  description: seo.businessDescription,
  url: siteUrl,
  image: `${siteUrl}/opengraph-image`,
  telephone: phone.e164,
  address: {
    "@type": "PostalAddress",
    streetAddress: address.street,
    postalCode: address.postalCode,
    addressLocality: address.city,
    addressCountry: address.countryCode,
  },
  areaServed: [
    { "@type": "City", name: "Genève" },
    { "@type": "AdministrativeArea", name: "Suisse romande" },
  ],
  employee: [
    { "@type": "Person", name: team.contactPerson.name },
    { "@type": "Person", name: team.maker.name },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <Work />
      <Offer />
      <Method />
      <Team />
      <ContactBand />
    </>
  );
}
