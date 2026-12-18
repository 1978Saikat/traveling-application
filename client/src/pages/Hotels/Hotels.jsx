/* ==========================================================
   Hotels.jsx

   Purpose:
   --------
   Main Hotels page.

   Displays:
   • SEO
   • Breadcrumb
   • Hero Banner
   • Search
   • Filters
   • Sort
   • Hotel Grid
   • Pagination
   • FAQ
   • CTA

   Data Source:
   ------------
   src/data/hotels.js
   src/data/seo.js

   Future Backend:
   ---------------
   Hotels will be fetched from MongoDB/API.

========================================================== */

import { useState } from "react";

/* ==========================================================
   HOTEL DATA
========================================================== */

import hotels from "@/data/hotels";

/* ==========================================================
   GLOBAL SEO DATA
========================================================== */

import { siteSEO, defaultSEO } from "@/data/seo";

/* ==========================================================
   SEO COMPONENTS
========================================================== */

import SEO from "@/components/seo/SEO";
import CanonicalUrl from "@/components/seo/CanonicalUrl";
import StructuredData from "@/components/seo/StructuredData";
import Breadcrumbs from "@/components/seo/Breadcrumbs";

/* ==========================================================
   HOTEL PAGE COMPONENTS
========================================================== */

import Pagination from "@/components/common/Pagination";

import {
  HotelsHero,
  HotelSearchBar,
  HotelFilters,
  HotelSort,
  HotelGrid,
  HotelsFAQ,
  HotelsCTA,
} from "@/components/hotels";

/* ==========================================================
   HOTELS PAGE

   This page is responsible for:

   1. SEO
   2. Breadcrumb navigation
   3. Hotel search
   4. Hotel filters
   5. Hotel sorting
   6. Hotel listing
   7. Pagination
   8. FAQ
   9. CTA

   `hotels.js` is the current single source of truth
   for hotel listing data.
========================================================== */

export default function Hotels() {
  /* ========================================================
     FUTURE BACKEND STATE

     Pagination is currently handled on the frontend.

     Later, when MongoDB/backend integration is added,
     this state can be connected to API query parameters.
  ======================================================== */

  const [currentPage, setCurrentPage] = useState(1);

  /* ========================================================
     PAGE SEO DATA

     Keep page-specific SEO data inside this component.

     This avoids referencing an undefined `seo` object and
     keeps the current page independent from the old SEO
     structure.
  ======================================================== */

  const seo = {
    title: "Hotels in India | TravelMate",

    description:
      "Discover and book comfortable hotels across India. Explore trusted accommodations, great locations, flexible stays and competitive prices with TravelMate.",

    keywords: [
      ...defaultSEO.keywords,
      "Hotels in India",
      "Hotel Booking",
      "Best Hotels",
      "Affordable Hotels",
      "Luxury Hotels",
      "Travel Hotels",
    ],

    image: defaultSEO.image,

    robots: defaultSEO.robots,
  };

  /* ========================================================
     CANONICAL URL

     The Hotels listing page has one fixed canonical URL.
  ======================================================== */

  const canonicalUrl = `${siteSEO.siteUrl}/hotels`;

  /* ========================================================
     BREADCRUMB DATA

     The shared Breadcrumbs.jsx component expects:

     {
       name: "...",
       url: "..."
     }

     The last item represents the current page.
  ======================================================== */

  const breadcrumbData = [
    {
      name: "Home",
      url: "/",
    },

    {
      name: "Hotels",
      url: "/hotels",
    },
  ];

  /* ========================================================
     STRUCTURED DATA

     This describes the Hotels page as a collection/listing
     page.
  ======================================================== */

  const structuredData = {
    "@context": "https://schema.org",

    "@type": "CollectionPage",

    name: seo.title,

    description: seo.description,

    url: canonicalUrl,
  };

  /* ========================================================
     RENDER
  ======================================================== */

  return (
    <>
      {/* ==================================================
          SEO
      ================================================== */}

      <SEO
        title={seo.title}
        description={seo.description}
        keywords={seo.keywords}
        image={seo.image}
        robots={seo.robots}
        canonical={canonicalUrl}
      />

      <CanonicalUrl url={canonicalUrl} />

      <StructuredData type="CollectionPage" data={structuredData} />

      {/* ==================================================
          BREADCRUMBS

          Breadcrumbs.jsx already handles its own layout
          and max-width.

          Do not wrap it in another max-w-7xl container.
      ================================================== */}

      <section className="border-b border-gray-200 bg-white hidden">
        <div
          className="
            mx-auto
            max-w-7xl
            px-4
            py-4
            sm:px-6
            lg:px-8
          "
        >
          <Breadcrumbs items={breadcrumbData} />
        </div>
      </section>

      {/* ==================================================
          HERO
      ================================================== */}

      <HotelsHero />

      {/* ==================================================
          SEARCH
      ================================================== */}

      {/* <section
        className="
          mx-auto
          max-w-7xl
          px-6
          pt-20
          pb-10
        "
      >
        
      </section> */}

      <HotelSearchBar />

      {/* ==================================================
          HOTEL FILTERS + LISTING
      ================================================== */}

      <section
        className="
          mx-auto
          max-w-7xl
          px-6
          pt-20
          pb-10
        "
      >
        <div
          className="
            grid
            gap-8

            lg:grid-cols-4
          "
        >
          {/* ==============================================
              FILTERS
          ============================================== */}

          <aside className="lg:col-span-1">
            <HotelFilters />
          </aside>

          {/* ==============================================
              HOTEL LISTING
          ============================================== */}

          <main className="lg:col-span-3">
            {/* --------------------------------------------
                SORT
            -------------------------------------------- */}

            <HotelSort />

            {/* --------------------------------------------
                HOTEL GRID

                hotels.js provides the current hotel data.
            -------------------------------------------- */}

            <HotelGrid hotels={hotels} />

            {/* --------------------------------------------
                PAGINATION

                Currently using frontend pagination.

                The backend/API can replace this later.
            -------------------------------------------- */}

            <Pagination
              currentPage={currentPage}
              totalPages={5}
              onPageChange={setCurrentPage}
              ariaLabel="Hotels pagination"
            />
          </main>
        </div>
      </section>

      {/* ==================================================
          CTA
      ================================================== */}

      <HotelsCTA />
    </>
  );
}