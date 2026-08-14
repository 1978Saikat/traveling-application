import { Helmet } from "react-helmet-async";

import { organizationSEO, siteSEO } from "@/data/seo";

/*
============================================================
StructuredData.jsx

Purpose:
Reusable Schema.org JSON-LD component.

Supported:
- Organization
- CollectionPage
- Hotel
- LodgingBusiness
- FAQ
- Article
- Breadcrumb
- WebPage
- Custom schema objects

This component is intentionally reusable across
all current and future pages.
============================================================
*/

export default function StructuredData({ type = "Organization", data = {} }) {
  /*
  ==========================================================
  BUILD SCHEMA
  ==========================================================
  */

  const schema = buildSchema(type, data);

  /*
  ==========================================================
  RENDER JSON-LD
  ==========================================================
  */

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
  );
}

/*
============================================================
SCHEMA BUILDER
============================================================
*/

function buildSchema(type, data) {
  /*
  ----------------------------------------------------------
  If the caller already provides a complete Schema.org
  object, preserve it.

  This is useful for dynamic detail pages such as:
  HotelDetails
  HomestayDetails
  DestinationDetails
  ----------------------------------------------------------
  */

  if (data && typeof data === "object" && data["@type"]) {
    return {
      "@context": data["@context"] || "https://schema.org",
      ...data,
    };
  }

  switch (type) {
    case "CollectionPage":
      return collectionPageSchema(data);

    case "Hotel":
      return hotelSchema(data);

    case "LodgingBusiness":
      return lodgingBusinessSchema(data);

    case "FAQ":
      return faqSchema(data);

    case "Article":
      return articleSchema(data);

    case "Breadcrumb":
      return breadcrumbSchema(data);

    case "WebPage":
      return webPageSchema(data);

    case "Organization":
    default:
      return organizationSchema();
  }
}

/*
============================================================
ORGANIZATION SCHEMA
============================================================
*/

function organizationSchema() {
  return {
    "@context": "https://schema.org",

    "@type": "Organization",

    name: organizationSEO.name,

    url: organizationSEO.url,

    logo: organizationSEO.logo,

    email: organizationSEO.email,

    telephone: organizationSEO.telephone,

    sameAs: organizationSEO.sameAs,

    address: {
      "@type": "PostalAddress",

      addressCountry: organizationSEO.address?.addressCountry || "IN",
    },
  };
}

/*
============================================================
COLLECTION PAGE SCHEMA
============================================================
*/

function collectionPageSchema(data) {
  return {
    "@context": "https://schema.org",

    "@type": "CollectionPage",

    name: data.name || "",

    description: data.description || "",

    url: data.url || "",
  };
}

/*
============================================================
HOTEL SCHEMA
============================================================
*/

function hotelSchema(data) {
  const schema = {
    "@context": "https://schema.org",

    "@type": "Hotel",

    name: data.name || "",

    description: data.description || "",

    image: data.image || data.images || [],

    url: data.url || data.canonical || "",
  };

  /*
  ----------------------------------------------------------
  Address
  ----------------------------------------------------------
  */

  if (data.location) {
    if (typeof data.location === "string") {
      schema.address = {
        "@type": "PostalAddress",

        addressLocality: data.location,

        addressCountry: "IN",
      };
    } else {
      schema.address = {
        "@type": "PostalAddress",

        streetAddress: data.location.address || "",

        addressLocality: data.location.city || "",

        addressRegion: data.location.state || "",

        addressCountry: data.location.country || "IN",
      };
    }
  }

  /*
  ----------------------------------------------------------
  Rating
  ----------------------------------------------------------
  */

  if (data.rating) {
    const ratingScore =
      typeof data.rating === "object" ? data.rating.score : data.rating;

    const reviewCount =
      typeof data.rating === "object" ? data.rating.reviews : data.reviews;

    if (ratingScore) {
      schema.aggregateRating = {
        "@type": "AggregateRating",

        ratingValue: ratingScore,

        reviewCount: reviewCount || 0,

        bestRating: 10,

        worstRating: 1,
      };
    }
  }

  return schema;
}

/*
============================================================
LODGING BUSINESS SCHEMA

Used for:
- Homestays
- Vacation rentals
- Similar accommodation types
============================================================
*/

function lodgingBusinessSchema(data) {
  const schema = {
    "@context": "https://schema.org",

    "@type": "LodgingBusiness",

    name: data.name || "",

    description: data.description || data.shortDescription || "",

    url: data.url || data.canonical || "",

    image: data.image || data.images || data.gallery || data.thumbnail || [],
  };

  /*
  ----------------------------------------------------------
  Address
  ----------------------------------------------------------
  */

  if (data.location) {
    schema.address = {
      "@type": "PostalAddress",

      streetAddress: data.location.address || "",

      addressLocality: data.location.city || "",

      addressRegion: data.location.state || "",

      addressCountry: data.location.country || "IN",
    };
  }

  /*
  ----------------------------------------------------------
  Rating
  ----------------------------------------------------------
  */

  if (data.rating) {
    const score =
      typeof data.rating === "object" ? data.rating.score : data.rating;

    const reviews =
      typeof data.rating === "object" ? data.rating.reviews : data.reviews;

    if (score) {
      schema.aggregateRating = {
        "@type": "AggregateRating",

        ratingValue: score,

        reviewCount: reviews || 0,

        bestRating: 10,

        worstRating: 1,
      };
    }
  }

  return schema;
}

/*
============================================================
FAQ SCHEMA
============================================================
*/

function faqSchema(data) {
  return {
    "@context": "https://schema.org",

    "@type": "FAQPage",

    mainEntity: (data.questions || []).map((item) => ({
      "@type": "Question",

      name: item.question,

      acceptedAnswer: {
        "@type": "Answer",

        text: item.answer,
      },
    })),
  };
}

/*
============================================================
ARTICLE SCHEMA
============================================================
*/

function articleSchema(data) {
  return {
    "@context": "https://schema.org",

    "@type": "Article",

    headline: data.title || "",

    image: data.image || [],

    description: data.description || "",

    author: {
      "@type": "Person",

      name: data.author || "",
    },

    publisher: {
      "@type": "Organization",

      name: siteSEO.siteName,

      url: siteSEO.siteUrl,

      logo: organizationSEO.logo,
    },

    datePublished: data.datePublished || undefined,

    dateModified: data.dateModified || data.datePublished || undefined,
  };
}

/*
============================================================
WEB PAGE SCHEMA
============================================================
*/

function webPageSchema(data) {
  return {
    "@context": "https://schema.org",

    "@type": "WebPage",

    name: data.name || "",

    description: data.description || "",

    url: data.url || "",
  };
}

/*
============================================================
BREADCRUMB SCHEMA
============================================================
*/

function breadcrumbSchema(data) {
  return {
    "@context": "https://schema.org",

    "@type": "BreadcrumbList",

    itemListElement: (data.items || []).map((item, index) => {
      const itemUrl = item.url || item.href || "";

      return {
        "@type": "ListItem",

        position: index + 1,

        name: item.name || item.label || "",

        ...(itemUrl
          ? {
              item: itemUrl.startsWith("http")
                ? itemUrl
                : `${siteSEO.siteUrl}${itemUrl}`,
            }
          : {}),
      };
    }),
  };
}
