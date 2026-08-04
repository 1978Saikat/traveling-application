/* ==========================================================
   seo.js

   Purpose:
   --------
   SEO utility functions used throughout the TravelMate
   application.

   Used By:
   --------
   • SEO.jsx
   • useSEO.js
   • Hotel Details
   • Traveler Stories
   • Future Dynamic Pages

   Benefits:
   ---------
   • Reusable
   • Consistent SEO
   • Backend Ready
   • Easy Maintenance

========================================================== */

import {
    defaultSEO,
    openGraphSEO,
    twitterSEO,
    siteSEO,
} from "@/data/seo";

/* ==========================================================
   Merge SEO Data
========================================================== */

export function buildSEO(pageSEO = {}) {
    return {
        ...defaultSEO,
        ...pageSEO,

        keywords:
            pageSEO.keywords || defaultSEO.keywords,

        openGraph: {
            ...openGraphSEO,
            ...(pageSEO.openGraph || {}),
        },

        twitter: {
            ...twitterSEO,
            ...(pageSEO.twitter || {}),
        },
    };
}

/* ==========================================================
   Build Page Title
========================================================== */

export function buildPageTitle(title) {
    if (!title) {
        return defaultSEO.title;
    }

    return `${title} | ${siteSEO.siteName}`;
}

/* ==========================================================
   Build Canonical URL
========================================================== */

export function buildCanonical(path = "") {
    return `${siteSEO.siteUrl}${path}`;
}

/* ==========================================================
   Build Meta Keywords
========================================================== */

export function buildKeywords(keywords = []) {
    if (!keywords.length) {
        return defaultSEO.keywords.join(", ");
    }

    return keywords.join(", ");
}

/* ==========================================================
   Build Open Graph Image
========================================================== */

export function buildOGImage(image) {
    return image || openGraphSEO.image;
}

/* ==========================================================
   Build Robots Directive
========================================================== */

export function buildRobots(robots) {
    return robots || defaultSEO.robots;
}