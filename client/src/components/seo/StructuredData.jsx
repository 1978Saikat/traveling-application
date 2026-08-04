/* ==========================================================
   StructuredData.jsx

   Purpose:
   --------
   Renders Schema.org JSON-LD structured data.

   Used By:
   --------
   • Home
   • About
   • Hotels
   • Hotel Details
   • FAQ
   • Traveler Stories
   • Future Dynamic Pages

   Benefits:
   ---------
   • Google Rich Results
   • Better SEO
   • Backend Ready
   • Reusable

========================================================== */

import { Helmet } from "react-helmet-async";

import { organizationSEO, siteSEO } from "@/data/seo";

/* ==========================================================
   Component
========================================================== */

export default function StructuredData({ type = "Organization", data = {} }) {
  const schema = buildSchema(type, data);

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
  );
}

/* ==========================================================
   Schema Builder
========================================================== */

function buildSchema(type, data) {
  switch (type) {
    case "Hotel":
      return hotelSchema(data);

    case "FAQ":
      return faqSchema(data);

    case "Article":
      return articleSchema(data);

    case "Breadcrumb":
      return breadcrumbSchema(data);

    case "Organization":
    default:
      return organizationSchema();
  }
}

/* ==========================================================
   Organization Schema
========================================================== */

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

      addressCountry: organizationSEO.address.addressCountry,
    },
  };
}

/* ==========================================================
   Hotel Schema
========================================================== */

function hotelSchema(data) {
  return {
    "@context": "https://schema.org",

    "@type": "Hotel",

    name: data.name,

    image: data.image,

    description: data.description,

    address: {
      "@type": "PostalAddress",

      addressLocality: data.location,

      addressCountry: "India",
    },

    aggregateRating: data.rating
      ? {
          "@type": "AggregateRating",

          ratingValue: data.rating,

          reviewCount: data.reviews,
        }
      : undefined,
  };
}

/* ==========================================================
   FAQ Schema
========================================================== */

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

/* ==========================================================
   Article Schema
========================================================== */

function articleSchema(data) {
  return {
    "@context": "https://schema.org",

    "@type": "Article",

    headline: data.title,

    image: data.image,

    description: data.description,

    author: {
      "@type": "Person",

      name: data.author,
    },

    publisher: {
      "@type": "Organization",

      name: siteSEO.siteName,
    },

    datePublished: data.datePublished,
  };
}

/* ==========================================================
   Breadcrumb Schema
========================================================== */

function breadcrumbSchema(data) {
  return {
    "@context": "https://schema.org",

    "@type": "BreadcrumbList",

    itemListElement: (data.items || []).map((item, index) => ({
      "@type": "ListItem",

      position: index + 1,

      name: item.name,

      item: `${siteSEO.siteUrl}${item.url}`,
    })),
  };
}
