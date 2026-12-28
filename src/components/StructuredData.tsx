import { content, type Locale } from "@/data/content";
import { packages, studio } from "@/data/studio";

/**
 * Facts about the studio for Google (not shown on the page): the name to use
 * above the search result, the logo, and the packages with their prices.
 * No phone number here: the owner doesn't want it printed.
 */
export function StructuredData({ locale }: { locale: Locale }) {
  const studioId = `${studio.url}/#studio`;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": studioId,
        name: studio.name,
        url: studio.url,
        logo: `${studio.url}/icon.png`,
        address: { "@type": "PostalAddress", addressLocality: "Kuala Lumpur", addressCountry: "MY" },
      },
      {
        "@type": "WebSite",
        "@id": `${studio.url}/#website`,
        name: studio.name,
        alternateName: ["Crown and Seal Studio", "crownandsealstudio.com"],
        url: `${studio.url}/`,
        inLanguage: ["en", "my"],
        publisher: { "@id": studioId },
      },
      {
        "@type": "Service",
        name: studio.subtitle,
        description: content[locale].meta.description,
        provider: { "@id": studioId },
        areaServed: "MY",
        offers: packages.map((p) => ({
          "@type": "Offer",
          name: p.name,
          priceSpecification: {
            "@type": "PriceSpecification",
            priceCurrency: "MYR",
            ...(p.priceFrom ? { minPrice: p.price } : { price: p.price }),
          },
        })),
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
