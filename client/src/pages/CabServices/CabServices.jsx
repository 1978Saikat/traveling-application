/* ==========================================================
   CabServices.jsx

   Purpose:
   --------
   Main Cab Services page.

   Displays:
   • SEO
   • Breadcrumbs
   • Hero
   • Search
   • Featured Cabs
   • Filters
   • Sorting
   • Cab Grid
   • Pagination
   • CTA

   Data Source:
   ------------
   src/data/cab-services.js

   Future Backend:
   ---------------
   • MongoDB
   • Search API
   • Filter API
   • Sorting API
   • Pagination API

========================================================== */

import { useMemo, useState } from "react";

import cabServices from "@/data/cab-services";

import { getSEO, getCanonicalUrl } from "@/data/seo";

import SEO from "@/components/seo/SEO";
import CanonicalUrl from "@/components/seo/CanonicalUrl";
import StructuredData from "@/components/seo/StructuredData";
import Breadcrumbs from "@/components/seo/Breadcrumbs";

import CabHero from "@/components/cab-services/CabHero";
import CabSearch from "@/components/cab-services/CabSearch";
import CabFilters from "@/components/cab-services/CabFilters";
import CabSort from "@/components/cab-services/CabSort";
import CabGrid from "@/components/cab-services/CabGrid";
import FeaturedCabs from "@/components/cab-services/FeaturedCabs";
import CabPagination from "@/components/cab-services/CabPagination";
import CabCTA from "@/components/cab-services/CabCTA";

export default function CabServices() {
  /* ======================================
      SEO
  ======================================= */

  const seo = getSEO("cab-services");

  /* ======================================
      State
  ======================================= */

  const [sortBy, setSortBy] = useState("recommended");

  const [currentPage, setCurrentPage] = useState(1);

  /* ======================================
      Items Per Page
  ======================================= */

  const itemsPerPage = 6;

  /* ======================================
      Sort Cab Services
  ======================================= */

  const sortedCabs = useMemo(() => {
    const data = [...cabServices];

    switch (sortBy) {
      case "price-low":
        data.sort((a, b) => a.pricing.current - b.pricing.current);
        break;

      case "price-high":
        data.sort((a, b) => b.pricing.current - a.pricing.current);
        break;

      case "rating":
        data.sort((a, b) => b.rating.score - a.rating.score);
        break;

      case "popular":
        data.sort((a, b) => b.rating.reviews - a.rating.reviews);
        break;

      case "availability":
        data.sort((a, b) => Number(b.available) - Number(a.available));
        break;

      case "luxury":
        data.sort((a, b) => {
          const luxuryTypes = ["Luxury", "Premium", "Luxury SUV"];

          return (
            Number(luxuryTypes.includes(b.vehicleType)) -
            Number(luxuryTypes.includes(a.vehicleType))
          );
        });
        break;

      case "newest":
        data.sort((a, b) => b.id - a.id);
        break;

      default:
        break;
    }

    return data;
  }, [sortBy]);

  /* ======================================
      Pagination
  ======================================= */

  const totalPages = Math.ceil(sortedCabs.length / itemsPerPage);

  const startIndex = (currentPage - 1) * itemsPerPage;

  const currentCabs = sortedCabs.slice(startIndex, startIndex + itemsPerPage);

  /* ======================================
      Sort Handler
  ======================================= */

  function handleSortChange(value) {
    setSortBy(value);
    setCurrentPage(1);
  }

  /* ======================================
      Page Handler
  ======================================= */

  function handlePageChange(page) {
    setCurrentPage(page);
  }

  /* ======================================
      Breadcrumbs
  ======================================= */

  const breadcrumbs = [
    {
      label: "Home",
      href: "/",
    },
    {
      label: "Cab Services",
    },
  ];

  /* ======================================
      Structured Data
  ======================================= */

  const structuredData = {
    "@context": "https://schema.org",

    "@type": "CollectionPage",

    name: seo.title,

    description: seo.description,

    url: getCanonicalUrl("/cab-services"),
  };

  return (
    <>
      {/* ======================================
          SEO
      ======================================= */}

      <SEO {...seo} />

      <CanonicalUrl url={getCanonicalUrl("/cab-services")} />

      <StructuredData data={structuredData} />

      <Breadcrumbs items={breadcrumbs} />

      {/* ======================================
          Hero
      ======================================= */}

      <CabHero />

      {/* ======================================
          Search
      ======================================= */}

      <CabSearch />

      {/* ======================================
          Featured Cabs
      ======================================= */}

      <FeaturedCabs />

      {/* ======================================
          Main Listing
      ======================================= */}

      <section
        className="
          bg-white

          py-20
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

              gap-10

              lg:grid-cols-4
            "
          >
            {/* ======================================
                Filters
            ======================================= */}

            <aside>
              <CabFilters />
            </aside>

            {/* ======================================
                Results
            ======================================= */}

            <div
              className="
                lg:col-span-3
              "
            >
              <CabSort
                totalResults={sortedCabs.length}
                sortBy={sortBy}
                onSortChange={handleSortChange}
              />

              <CabGrid cabs={currentCabs} />

              <CabPagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ======================================
          CTA
      ======================================= */}

      <CabCTA />
    </>
  );
}
