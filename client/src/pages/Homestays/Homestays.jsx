/* ==========================================================
   Homestays.jsx

   Purpose:
   --------
   Main Homestays page.

   Displays:
   • SEO
   • Hero
   • Search
   • Featured Homestays
   • Filters
   • Sort
   • Grid
   • Pagination
   • CTA

   Data Source:
   ------------
   src/data/homestays.js

   Future Backend:
   ---------------
   • MongoDB
   • Search API
   • Filters API
   • Sorting
   • Pagination

========================================================== */

import { useMemo, useState } from "react";

import homestays from "@/data/homestays";
import { siteSEO, defaultSEO } from "@/data/seo";

import SEO from "@/components/seo/SEO";
import CanonicalUrl from "@/components/seo/CanonicalUrl";
import StructuredData from "@/components/seo/StructuredData";
import Breadcrumbs from "@/components/seo/Breadcrumbs";

import HomestaysHero from "@/components/homestays/HomestaysHero";
import HomestaySearch from "@/components/homestays/HomestaySearch";
import FeaturedHomestays from "@/components/homestays/FeaturedHomestays";
import HomestayFilters from "@/components/homestays/HomestayFilters";
import HomestaySort from "@/components/homestays/HomestaySort";
import HomestayGrid from "@/components/homestays/HomestayGrid";
import Pagination from "@/components/common/Pagination";
import HomestaysCTA from "@/components/homestays/HomestaysCTA";

/* ==========================================================
   HOMESTAYS PAGE

   This page is responsible for:

   1. Loading homestay data
   2. Managing sorting
   3. Managing pagination
   4. Preparing SEO information
   5. Passing data to child components

   The actual UI is handled by the child components.
========================================================== */

export default function Homestays() {
  /* ========================================================
     SEO CONFIGURATION

     Page-specific SEO information is defined here.

     Global SEO values such as the default image,
     robots configuration, and keywords come from seo.js.
  ======================================================== */

  const seo = {
    title: "Homestays in India | TravelMate",

    description:
      "Discover comfortable and trusted homestays across India. Explore unique stays, local experiences and affordable accommodation with TravelMate.",

    keywords: [
      ...defaultSEO.keywords,
      "Homestays in India",
      "Homestay Booking",
      "Best Homestays",
      "Affordable Homestays",
      "Vacation Homestays",
    ],

    image: defaultSEO.image,

    robots: defaultSEO.robots,
  };

  /* ========================================================
     SORTING STATE

     Controls the order in which homestays are displayed.

     Possible values:

     - recommended
     - price-low
     - price-high
     - rating
  ======================================================== */

  const [sortBy, setSortBy] = useState("recommended");

  /* ========================================================
     PAGINATION STATE

     Stores the currently visible page.
  ======================================================== */

  const [currentPage, setCurrentPage] = useState(1);

  /* ========================================================
     SORT HOMESTAYS

     useMemo prevents the sorting operation from running
     unnecessarily when unrelated state changes.

     We create a copy of the original data before sorting
     because Array.sort() mutates the original array.
  ======================================================== */

  const homestayList = useMemo(() => {
    const data = [...homestays];

    switch (sortBy) {
      /* ----------------------------------------------------
         PRICE: LOW TO HIGH
      ---------------------------------------------------- */

      case "price-low":
        data.sort(
          (a, b) => (a.pricing?.current ?? 0) - (b.pricing?.current ?? 0),
        );
        break;

      /* ----------------------------------------------------
         PRICE: HIGH TO LOW
      ---------------------------------------------------- */

      case "price-high":
        data.sort(
          (a, b) => (b.pricing?.current ?? 0) - (a.pricing?.current ?? 0),
        );
        break;

      /* ----------------------------------------------------
         HIGHEST RATED
      ---------------------------------------------------- */

      case "rating":
        data.sort((a, b) => (b.rating?.score ?? 0) - (a.rating?.score ?? 0));
        break;

      /* ----------------------------------------------------
         RECOMMENDED

         The original order from homestays.js is preserved.
      ---------------------------------------------------- */

      case "recommended":

      default:
        break;
    }

    return data;
  }, [sortBy]);

  /* ========================================================
     PAGINATION

     Number of homestays displayed on each page.
  ======================================================== */

  const itemsPerPage = 6;

  const totalPages = Math.max(1, Math.ceil(homestayList.length / itemsPerPage));

  /* ========================================================
     SAFE CURRENT PAGE

     If filtering/sorting later changes the number of pages,
     this prevents the application from trying to display
     a page that no longer exists.
  ======================================================== */

  const safeCurrentPage = Math.min(currentPage, totalPages);

  /* ========================================================
     CURRENT HOMESTAYS

     Extract only the records required for the current page.
  ======================================================== */

  const startIndex = (safeCurrentPage - 1) * itemsPerPage;

  const currentHomestays = homestayList.slice(
    startIndex,
    startIndex + itemsPerPage,
  );

  /* ========================================================
   BREADCRUMBS

   Keep the same data structure used by the
   Breadcrumbs component throughout the project.

   name -> text displayed to the user
   url  -> destination when the breadcrumb is clickable
======================================================== */

  const breadcrumbs = [
    {
      name: "Home",
      url: "/",
    },
    {
      name: "Homestays",
      url: "/homestays",
    },
  ];

  /* ========================================================
     CANONICAL URL

     CanonicalUrl.jsx expects the `path` prop.

     IMPORTANT:
     Do NOT use:

       <CanonicalUrl url={canonicalUrl} />

     because CanonicalUrl.jsx expects `path`.
  ======================================================== */

  const canonicalPath = "homestays";

  const canonicalUrl = `${siteSEO.siteUrl}/${canonicalPath}`;

  /* ========================================================
     STRUCTURED DATA

     CollectionPage describes this page as a collection
     of homestay listings.
  ======================================================== */

  const structuredData = {
    "@context": "https://schema.org",

    "@type": "CollectionPage",

    name: seo.title,

    description: seo.description,

    url: canonicalUrl,
  };

  /* ========================================================
     RENDER PAGE
  ======================================================== */

  return (
    <>
      {/* ==================================================
          SEO
      ================================================== */}

      <SEO {...seo} />

      {/* CanonicalUrl receives a PATH, not a complete URL. */}
      <CanonicalUrl path={canonicalPath} />

      <StructuredData data={structuredData} />

      {/* ==================================================
          BREADCRUMBS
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
          <Breadcrumbs items={breadcrumbs} />
        </div>
      </section>

      {/* ==================================================
          HERO
      ================================================== */}

      <HomestaysHero />

      {/* ==================================================
          SEARCH
      ================================================== */}

      <HomestaySearch />

      {/* ==================================================
          FEATURED HOMESTAYS

          Pass the central homestays data explicitly.

          This is important because FeaturedHomestays.jsx
          accepts a `homestays` prop.
      ================================================== */}

      <FeaturedHomestays homestays={homestays} />

      {/* ==================================================
          HOMESTAY RESULTS
      ================================================== */}

      <section id="homestay-results" className="bg-white py-20">
        <div
          className="
            mx-auto
            max-w-7xl
            px-6
          "
        >
          <div
            className="
              grid
              gap-8
              lg:grid-cols-4
            "
          >
            {/* ==========================================
                FILTERS
            =========================================== */}
            <aside className="lg:col-span-1">
              <HomestayFilters />
            </aside>

            {/* ==========================================
                RESULTS
            =========================================== */}

            <div className="lg:col-span-3">
              {/* ------------------------------------------
                  SORT
              ------------------------------------------- */}

              <HomestaySort
                totalResults={homestayList.length}
                sortBy={sortBy}
                onSortChange={(value) => {
                  setSortBy(value);

                  // Return to the first page whenever
                  // the sorting option changes.
                  setCurrentPage(1);
                }}
              />

              {/* ------------------------------------------
                  HOMESTAY GRID
              ------------------------------------------- */}

              <HomestayGrid homestays={currentHomestays} />

              {/* ------------------------------------------
                  PAGINATION
              ------------------------------------------- */}

              <Pagination
                currentPage={safeCurrentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
                variant="emerald"
                ariaLabel="Homestays pagination"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================
          CALL TO ACTION
      ================================================== */}

      <HomestaysCTA />
    </>
  );
}