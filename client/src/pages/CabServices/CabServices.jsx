import { useMemo, useState } from "react";

/* ==========================================================
   CAB DATA
========================================================== */

import cabServices from "@/data/cab-services";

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
   CAB SERVICE COMPONENTS
========================================================== */

import CabHero from "@/components/cab-services/CabHero";
import CabSearch from "@/components/cab-services/CabSearch";
import CabFilters from "@/components/cab-services/CabFilters";
import CabSort from "@/components/cab-services/CabSort";
import CabGrid from "@/components/cab-services/CabGrid";
import FeaturedCabs from "@/components/cab-services/FeaturedCabs";
import Pagination from "@/components/common/Pagination";
import CabCTA from "@/components/cab-services/CabCTA";

/* ==========================================================
   CAB SERVICES PAGE

   This page is responsible for:

   1. SEO
   2. Canonical URL
   3. Breadcrumb navigation
   4. Cab search
   5. Featured cabs
   6. Cab filters
   7. Cab sorting
   8. Cab listing
   9. Pagination
   10. CTA

   `cab-services.js` is the current source of truth
   for cab service listing data.
========================================================== */

export default function CabServices() {
  /* ========================================================
     PAGE SEO DATA
  ======================================================== */

  const seo = {
    title: "Cab Services in India | TravelMate",

    description:
      "Book reliable cab services across India with TravelMate. Choose from comfortable, affordable and premium cars for airport transfers, local travel and outstation journeys.",

    keywords: [
      ...defaultSEO.keywords,
      "Cab Services in India",
      "Cab Booking",
      "Taxi Booking",
      "Airport Cab",
      "Outstation Cab",
      "Luxury Cab",
    ],

    image: defaultSEO.image,

    robots: defaultSEO.robots,
  };

  /* ========================================================
     CANONICAL URL
  ======================================================== */

  const canonicalUrl = `${siteSEO.siteUrl}/cab-services`;

  /* ========================================================
     STATE
  ======================================================== */

  const [sortBy, setSortBy] = useState("recommended");

  const [currentPage, setCurrentPage] = useState(1);

  /* ========================================================
     ITEMS PER PAGE
  ======================================================== */

  const itemsPerPage = 6;

  /* ========================================================
     SORT CAB SERVICES
  ======================================================== */

  const sortedCabs = useMemo(() => {
    const data = [...cabServices];

    switch (sortBy) {
      /* ----------------------------------------------------
         Price: Low to High
      ---------------------------------------------------- */

      case "price-low":
        data.sort(
          (a, b) => (a.pricing?.current ?? 0) - (b.pricing?.current ?? 0),
        );

        break;

      /* ----------------------------------------------------
         Price: High to Low
      ---------------------------------------------------- */

      case "price-high":
        data.sort(
          (a, b) => (b.pricing?.current ?? 0) - (a.pricing?.current ?? 0),
        );

        break;

      /* ----------------------------------------------------
         Highest Rated
      ---------------------------------------------------- */

      case "rating":
        data.sort((a, b) => (b.rating?.score ?? 0) - (a.rating?.score ?? 0));

        break;

      /* ----------------------------------------------------
         Most Popular
      ---------------------------------------------------- */

      case "popular":
        data.sort(
          (a, b) => (b.rating?.reviews ?? 0) - (a.rating?.reviews ?? 0),
        );

        break;

      /* ----------------------------------------------------
         Availability
      ---------------------------------------------------- */

      case "availability":
        data.sort((a, b) => Number(b.available) - Number(a.available));

        break;

      /* ----------------------------------------------------
         Luxury
      ---------------------------------------------------- */

      case "luxury": {
        const luxuryTypes = ["Luxury", "Premium", "Luxury SUV"];

        data.sort(
          (a, b) =>
            Number(luxuryTypes.includes(b.vehicleType)) -
            Number(luxuryTypes.includes(a.vehicleType)),
        );

        break;
      }

      /* ----------------------------------------------------
         Newest
      ---------------------------------------------------- */

      case "newest":
        data.sort((a, b) => Number(b.id) - Number(a.id));

        break;

      /* ----------------------------------------------------
         Recommended
      ---------------------------------------------------- */

      case "recommended":

      default:
        break;
    }

    return data;
  }, [sortBy]);

  /* ========================================================
     PAGINATION
  ======================================================== */

  const totalPages = Math.max(1, Math.ceil(sortedCabs.length / itemsPerPage));

  const safeCurrentPage = Math.min(currentPage, totalPages);

  const startIndex = (safeCurrentPage - 1) * itemsPerPage;

  const currentCabs = sortedCabs.slice(startIndex, startIndex + itemsPerPage);

  /* ========================================================
     SORT HANDLER
  ======================================================== */

  function handleSortChange(value) {
    setSortBy(value);
    setCurrentPage(1);
  }

  /* ========================================================
     PAGE HANDLER
  ======================================================== */

  function handlePageChange(page) {
    setCurrentPage(page);
  }

  /* ========================================================
     BREADCRUMB DATA

     Breadcrumbs.jsx expects:

     {
       name: "...",
       url: "..."
     }
  ======================================================== */

  const breadcrumbData = [
    {
      name: "Home",
      url: "/",
    },

    {
      name: "Cab Services",
      url: "/cab-services",
    },
  ];

  /* ========================================================
     STRUCTURED DATA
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
      ================================================== */}

      <section className="border-b border-gray-200 bg-white">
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

      <CabHero />

      {/* ==================================================
          SEARCH
      ================================================== */}

      <CabSearch />

      {/* ==================================================
          FEATURED CABS
      ================================================== */}

      {/* <FeaturedCabs /> */}

      {/* ==================================================
          MAIN LISTING
      ================================================== */}

      <section
        className="
          bg-white
          py-10
        "
      >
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
              <CabFilters />
            </aside>

            {/* ==========================================
                RESULTS
            =========================================== */}

            <main className="lg:col-span-3">
              {/* ------------------------------------------
                  SORT
              ------------------------------------------- */}

              <CabSort
                totalResults={sortedCabs.length}
                sortBy={sortBy}
                onSortChange={handleSortChange}
              />

              {/* ------------------------------------------
                  CAB GRID
              ------------------------------------------- */}

              <CabGrid cabs={currentCabs} />

              {/* ------------------------------------------
                  PAGINATION
              ------------------------------------------- */}

              <Pagination
                currentPage={safeCurrentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
                ariaLabel="Cab services pagination"
              />
            </main>
          </div>
        </div>
      </section>

      {/* ==================================================
          CTA
      ================================================== */}

      <CabCTA />
    </>
  );
}
