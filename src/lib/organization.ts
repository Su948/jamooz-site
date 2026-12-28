import { companyFacts, rvcheirCompany } from "./company";

export const organization = {
  "@type": ["Organization", "Manufacturer"],
  "@id": `${companyFacts.website}/#organization`,
  name: companyFacts.brandName,
  alternateName: [companyFacts.displayName, "佳木子"],
  legalName: companyFacts.legalName,
  url: companyFacts.website,
  logo: {
    "@type": "ImageObject",
    url: `${companyFacts.website}/brand/jamooz.png`,
    width: 696,
    height: 156,
  },
  image: `${companyFacts.website}/opengraph-image.png`,
  description:
    "JAMOOZ manufactures massagers and personal care devices in Xiamen, China. Its team brings 20+ years of manufacturing experience to OEM and ODM development, sampling, private labeling and packaging.",
  foundingDate: companyFacts.foundingDate,
  foundingLocation: {
    "@type": "Place",
    name: companyFacts.location.label,
  },
  email: companyFacts.contact.email,
  telephone: companyFacts.contact.whatsappDisplay,
  address: {
    "@type": "PostalAddress",
    streetAddress: companyFacts.location.streetAddress,
    addressLocality: companyFacts.location.city,
    addressRegion: companyFacts.location.region,
    addressCountry: companyFacts.location.countryCode,
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    email: companyFacts.contact.email,
    telephone: companyFacts.contact.whatsappDisplay,
    availableLanguage: ["English", "Chinese"],
    areaServed: "Worldwide",
  },
  sameAs: [companyFacts.marketplaceProfile],
  subjectOf: {
    "@type": "WebPage",
    url: `${companyFacts.website}/certifications`,
    name: "JAMOOZ factory credentials and test reports",
    about: {
      "@type": "Organization",
      name: rvcheirCompany.displayName,
      description: "Manufacturing entity for JAMOOZ",
      hasCertification: {
        "@type": "Certification",
        name: "ISO 13485:2016 Quality Management System",
        certificationIdentification: "381260112R0S",
      },
      subjectOf: {
        "@type": "Report",
        name: "SGS On-Site Factory Assessment",
        identifier: "495040263_P+T",
        author: { "@type": "Organization", name: "SGS" },
      },
    },
  },
  knowsAbout: [
    "OEM and ODM massager manufacturing",
    "Personal care device development",
    "Scalp, neck, shoulder, eye and hand massagers",
    "Gua sha devices and massage chairs",
    "Private-label branding, housing colors and custom packaging",
  ],
};
