/* ==========================================================
   seo.js

   Purpose:
   --------
   Global SEO configuration for the TravelMate application.

   Used By:
   --------
   • SEO.jsx
   • useSEO.js
   • StructuredData.jsx
   • CanonicalUrl.jsx
   • All Pages

   Benefits:
   ---------
   • Single source of truth
   • Easy maintenance
   • SEO friendly
   • Backend ready
   • Social sharing ready

   Future Enhancements:
   --------------------
   • Backend SEO Management
   • Multi-language SEO
   • Dynamic Meta Tags
   • Sitemap Generation

========================================================== */

/* ==========================================================
   Site Configuration
========================================================== */

export const siteSEO = {
    siteName: "TravelMate",

    siteUrl: "https://www.travelmate.com",

    siteLogo: "/logo.png",

    defaultLanguage: "en-IN",

    author: "TravelMate",

    publisher: "TravelMate",

    copyright: `© ${new Date().getFullYear()} TravelMate. All Rights Reserved.`,
};

/* ==========================================================
   Default SEO
========================================================== */

export const defaultSEO = {
    title: "TravelMate | Hotels, Homestays, Cab Services & Food Packages",

    description:
        "TravelMate helps you discover hotels, homestays, cab services and food packages across India with secure booking, trusted reviews and affordable prices.",

    keywords: [
        "TravelMate",
        "Hotels",
        "Homestays",
        "Travel Booking",
        "Hotel Booking",
        "Cab Booking",
        "Food Packages",
        "Vacation",
        "India Tourism",
        "Holiday Packages",
    ],

    image: "/images/seo/default-banner.jpg",

    robots: "index, follow",
};

/* ==========================================================
   Open Graph Defaults
========================================================== */

export const openGraphSEO = {
    type: "website",

    locale: "en_IN",

    image: "/images/seo/default-banner.jpg",

    imageAlt: "TravelMate Travel Booking Platform",
};

/* ==========================================================
   Twitter Card Defaults
========================================================== */

export const twitterSEO = {
    card: "summary_large_image",

    creator: "@travelmate",

    site: "@travelmate",
};

/* ==========================================================
   Organization Structured Data
========================================================== */

export const organizationSEO = {
    name: "TravelMate",

    url: "https://www.travelmate.com",

    logo: "/logo.png",

    email: "support@travelmate.com",

    telephone: "+91-9876543210",

    address: {
        addressCountry: "India",
    },

    sameAs: [
        "https://facebook.com/travelmate",
        "https://instagram.com/travelmate",
        "https://x.com/travelmate",
        "https://linkedin.com/company/travelmate",
    ],
};

/* ==========================================================
   Default Breadcrumb
========================================================== */

export const breadcrumbHome = {
    name: "Home",
    url: "/",
};