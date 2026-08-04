/* ==========================================================
   SEO.jsx

   Purpose:
   --------
   Reusable SEO component.

   Used By:
   --------
   • All Pages

   Benefits:
   ---------
   • Dynamic Page Title
   • Meta Description
   • Open Graph
   • Twitter Cards
   • Canonical URL
   • Robots
   • Backend Ready

========================================================== */

import { Helmet } from "react-helmet-async";

import useSEO from "@/hooks/useSEO";

export default function SEO(pageSEO = {}) {
  const seo = useSEO(pageSEO);

  return (
    <Helmet>
      {/* ======================================
          Basic SEO
      ======================================= */}

      <title>{seo.title}</title>

      <meta name="description" content={seo.description} />

      <meta name="keywords" content={seo.keywords} />

      <meta name="robots" content={seo.robots} />

      {/* ======================================
          Canonical
      ======================================= */}

      <link rel="canonical" href={seo.canonical} />

      {/* ======================================
          Open Graph
      ======================================= */}

      <meta property="og:type" content={seo.openGraph.type} />

      <meta property="og:title" content={seo.openGraph.title} />

      <meta property="og:description" content={seo.openGraph.description} />

      <meta property="og:image" content={seo.openGraph.image} />

      <meta property="og:url" content={seo.openGraph.url} />

      <meta property="og:locale" content={seo.openGraph.locale} />

      {/* ======================================
          Twitter
      ======================================= */}

      <meta name="twitter:card" content={seo.twitter.card} />

      <meta name="twitter:title" content={seo.twitter.title} />

      <meta name="twitter:description" content={seo.twitter.description} />

      <meta name="twitter:image" content={seo.twitter.image} />
    </Helmet>
  );
}
