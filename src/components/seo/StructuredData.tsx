import { LAST_TIER, pricing } from "@/config/pricing";
import { site } from "@/config/site";

/** Diz aos motores de pesquisa quem está por trás do site e quanto custa (schema.org). */
export function StructuredData() {
  const organization = {
    "@type": "Organization",
    "@id": `${site.url}/#sculao`,
    name: site.name,
    description: site.description,
    url: site.url,
    logo: `${site.url}/apple-icon.png`,
    sameAs: Object.values(site.social),
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: `+${site.whatsapp.number}`,
      areaServed: "AO",
      availableLanguage: "pt",
    },
  };
  const application = {
    "@type": "SoftwareApplication",
    name: site.name,
    description: site.description,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Windows 10, Windows 11",
    inLanguage: "pt-AO",
    provider: { "@id": organization["@id"] },
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "AOA",
      lowPrice: pricing.tiers[0].monthly,
      highPrice: LAST_TIER.monthly,
      offerCount: pricing.tiers.length,
    },
  };
  const data = {
    "@context": "https://schema.org",
    "@graph": [organization, application],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
