/* ==========================================================
   useSEO.js

   Purpose:
   --------
   Custom hook for building SEO data for any page.

   Used By:
   --------
   • SEO.jsx
   • Home.jsx
   • About.jsx
   • Contact.jsx
   • FAQ.jsx
   • Hotels.jsx
   • HotelDetails.jsx
   • Traveler Stories
   • Future Dynamic Pages

   Benefits:
   ---------
   • Single SEO interface
   • Reusable
   • Backend Ready
   • Consistent Metadata
   • Easy Maintenance

========================================================== */

import { useMemo } from "react";

import {
    buildSEO,
    buildPageTitle,
    buildCanonical,
    buildKeywords,
    buildOGImage,
    buildRobots,
} from "@/utils/seo";

/* ==========================================================
   useSEO Hook
========================================================== */

export default function useSEO(pageSEO = {}) {
    return useMemo(() => {
        const seo = buildSEO(pageSEO);

        return {
            ...seo,

            /* ======================================
               Basic SEO
            ====================================== */

            title: buildPageTitle(seo.title),

            description: seo.description,

            keywords: buildKeywords(seo.keywords),

            canonical: buildCanonical(seo.canonical || ""),

            robots: buildRobots(seo.robots),

            /* ======================================
               Open Graph
            ====================================== */

            openGraph: {
                ...seo.openGraph,

                title: buildPageTitle(seo.title),

                description: seo.description,

                image: buildOGImage(
                    seo.openGraph?.image || seo.image
                ),

                url: buildCanonical(seo.canonical || ""),
            },

            /* ======================================
               Twitter
            ====================================== */

            twitter: {
                ...seo.twitter,

                title: buildPageTitle(seo.title),

                description: seo.description,

                image: buildOGImage(
                    seo.twitter?.image || seo.image
                ),
            },
        };
    }, [pageSEO]);
}