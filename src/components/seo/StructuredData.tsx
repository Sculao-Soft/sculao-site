import { site } from "@/config/site";

/** Diz aos motores de pesquisa quem está por trás do site (schema.org). */
export function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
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
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
