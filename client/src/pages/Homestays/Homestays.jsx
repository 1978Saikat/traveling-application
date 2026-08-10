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

import { getSEO, getCanonicalUrl } from "@/data/seo";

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
import HomestayPagination from "@/components/homestays/HomestayPagination";
import HomestaysCTA from "@/components/homestays/HomestaysCTA";

export default function Homestays() {
  /* ======================================
      SEO
  ======================================= */

  const seo = getSEO("homestays");

  /* ======================================
      State
  ======================================= */

  const [sortBy, setSortBy] = useState("recommended");

  const [currentPage, setCurrentPage] = useState(1);

  /* ======================================
      Future Search / Filter / Backend
  ======================================= */

  const homestayList = useMemo(() => {
    const data = [...homestays];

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

      default:
        break;
    }

    return data;
  }, [sortBy]);

  /* ======================================
      Pagination
  ======================================= */

  const itemsPerPage = 6;

  const totalPages = Math.ceil(homestayList.length / itemsPerPage);

  const start = (currentPage - 1) * itemsPerPage;

  const currentHomestays = homestayList.slice(start, start + itemsPerPage);

  /* ======================================
      Breadcrumbs
  ======================================= */

  const breadcrumbs = [
    {
      label: "Home",
      href: "/",
    },
    {
      label: "Homestays",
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

    url: getCanonicalUrl("/homestays"),
  };

  return (
    <>
      {/* ======================================
          SEO
      ======================================= */}

      <SEO {...seo} />

      <CanonicalUrl url={getCanonicalUrl("/homestays")} />

      <StructuredData data={structuredData} />

      <Breadcrumbs items={breadcrumbs} />

      {/* ======================================
          Hero
      ======================================= */}

      <HomestaysHero />

      {/* ======================================
          Search
      ======================================= */}

      <HomestaySearch />

      {/* ======================================
          Featured
      ======================================= */}

      <FeaturedHomestays />

      {/* ======================================
          Listing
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
            {/* Sidebar */}

            <div>
              <HomestayFilters />
            </div>

            {/* Content */}

            <div
              className="
                lg:col-span-3
              "
            >
              <HomestaySort
                totalResults={homestayList.length}
                sortBy={sortBy}
                onSortChange={setSortBy}
              />

              <HomestayGrid homestays={currentHomestays} />

              <HomestayPagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ======================================
          CTA
      ======================================= */}

      <HomestaysCTA />
    </>
  );
}
