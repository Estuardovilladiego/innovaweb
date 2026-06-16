import { SITE } from "@/lib/constants";

export function JsonLd() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: SITE.brandName,
    description:
      "Desarrollo de páginas web, tiendas online, sistemas administrativos y clases de bases de datos. Especialistas en Next.js, JavaScript y SQL.",
    url: SITE.url,
    email: SITE.email,
    telephone: SITE.phoneFormatted,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Barranquilla",
      addressCountry: "CO",
    },
    areaServed: {
      "@type": "Country",
      name: "Colombia",
    },
    priceRange: "$$",
    serviceType: [
      "Desarrollo Web",
      "Ecommerce",
      "Sistemas Administrativos",
      "Landing Pages",
      "Integración de APIs",
    ],
    knowsAbout: [
      "Next.js",
      "JavaScript",
      "MySQL",
      "SQL Server",
      "C#",
      "HTML5",
      "CSS3",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
