import type { Metadata } from "next";

export const SITE_CONFIG = {
  name: "Mahima Caterers",
  legalName: "Mahima Caterers",
  tagline: "Royal Indian Wedding Planning, Mandap Decoration & Catering",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://mahimacaterers.com").replace(
    /\/+$/,
    ""
  ),
  email: "info@mahimacaterers.com",
  phone: "+91-97852-67056",
  phoneHref: "tel:+919785267056",
  whatsappUrl: "https://wa.me/919785267056",
  foundingYear: "2000",
  address: {
    streetAddress:
      "Shop No B57, Ambedkar Nagar, Imli Phatak, Tonk Phatak",
    addressLocality: "Jaipur",
    addressRegion: "Rajasthan",
    postalCode: "302015",
    addressCountry: "IN",
  },
  serviceAreas: ["Jaipur", "Udaipur", "Jodhpur", "Pushkar", "Rajasthan"],
  socialProfiles: [
    "https://facebook.com",
    "https://instagram.com",
  ],
  defaultOgImage: "/images/hero-royal-mandap.jpg",
} as const;

export function absoluteUrl(path: string): string {
  const cleanPath = path === "/" ? "/" : `/${path.replace(/^\/+|\/+$/g, "")}`;
  return `${SITE_CONFIG.url}${cleanPath}`;
}

interface PageSeoOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  ogImage?: string;
  ogAlt?: string;
  noIndex?: boolean;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  ogImage = SITE_CONFIG.defaultOgImage,
  ogAlt = "Mahima Caterers — Royal Indian Wedding Mandap and Catering in Jaipur",
  noIndex = false,
}: PageSeoOptions): Metadata {
  const canonical = absoluteUrl(path);
  const imageUrl = ogImage.startsWith("http")
    ? ogImage
    : `${SITE_CONFIG.url}${ogImage.startsWith("/") ? ogImage : `/${ogImage}`}`;

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: SITE_CONFIG.name,
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: ogAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_CONFIG.url}/#organization`,
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    logo: `${SITE_CONFIG.url}/images/hero-royal-mandap.jpg`,
    email: SITE_CONFIG.email,
    telephone: SITE_CONFIG.phone,
    foundingDate: SITE_CONFIG.foundingYear,
    address: {
      "@type": "PostalAddress",
      ...SITE_CONFIG.address,
    },
    sameAs: SITE_CONFIG.socialProfiles,
  };
}

export function buildLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "ProfessionalService"],
    "@id": `${SITE_CONFIG.url}/#localbusiness`,
    name: SITE_CONFIG.name,
    description:
      "Indian wedding planner, royal mandap decorator, floral wedding designer, and traditional Indian caterer serving Jaipur and Rajasthan since 2000.",
    url: SITE_CONFIG.url,
    image: [
      `${SITE_CONFIG.url}/images/hero-royal-mandap.jpg`,
      `${SITE_CONFIG.url}/images/about-royal-feast.jpg`,
      `${SITE_CONFIG.url}/images/venue-jaipur-palace.jpg`,
    ],
    telephone: SITE_CONFIG.phone,
    email: SITE_CONFIG.email,
    address: {
      "@type": "PostalAddress",
      ...SITE_CONFIG.address,
    },
    areaServed: SITE_CONFIG.serviceAreas.map((area) => ({
      "@type": "Place",
      name: area,
    })),
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "10:00",
        closes: "20:00",
      },
    ],
    sameAs: SITE_CONFIG.socialProfiles,
  };
}

export function buildWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_CONFIG.url}/#website`,
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    inLanguage: "en-IN",
    publisher: {
      "@id": `${SITE_CONFIG.url}/#organization`,
    },
  };
}

export function buildWebPageSchema({
  name,
  description,
  path,
  image,
}: {
  name: string;
  description: string;
  path: string;
  image?: string;
}) {
  const url = absoluteUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: "en-IN",
    isPartOf: {
      "@id": `${SITE_CONFIG.url}/#website`,
    },
    ...(image
      ? {
          primaryImageOfPage: {
            "@type": "ImageObject",
            url: `${SITE_CONFIG.url}${image}`,
          },
        }
      : {}),
  };
}

export function buildServiceSchema({
  name,
  description,
  path,
  image,
  serviceType,
}: {
  name: string;
  description: string;
  path: string;
  image: string;
  serviceType: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    serviceType,
    url: absoluteUrl(path),
    image: `${SITE_CONFIG.url}${image}`,
    provider: {
      "@id": `${SITE_CONFIG.url}/#localbusiness`,
    },
    areaServed: SITE_CONFIG.serviceAreas.map((area) => ({
      "@type": "Place",
      name: area,
    })),
  };
}

export function buildBreadcrumbSchema(
  items: { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildFAQSchema(
  faqs: { question: string; answer: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildImageGallerySchema(
  images: { title: string; subtitle: string; image: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: "Mahima Caterers Indian Wedding Portfolio",
    url: absoluteUrl("/gallery"),
    associatedMedia: images.map((img) => ({
      "@type": "ImageObject",
      name: img.title,
      caption: img.subtitle,
      contentUrl: `${SITE_CONFIG.url}${img.image}`,
      url: `${SITE_CONFIG.url}${img.image}`,
    })),
  };
}
