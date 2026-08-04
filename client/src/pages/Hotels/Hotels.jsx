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

import hotels from "@/data/hotels";
import seo from "@/data/seo";

import SEO from "@/components/seo/SEO";
import CanonicalUrl from "@/components/seo/CanonicalUrl";
import StructuredData from "@/components/seo/StructuredData";
import Breadcrumbs from "@/components/seo/Breadcrumbs";

import {
  HotelsHero,
  HotelSearch,
  HotelFilters,
  HotelSort,
  HotelGrid,
  HotelPagination,
  HotelsFAQ,
  HotelsCTA,
} from "@/components/hotels";

export default function Hotels() {
  /* ======================================
      Future Backend States
  ======================================= */

  const [currentPage, setCurrentPage] = useState(1);

  /*
      Future Backend

      const [search, setSearch] = useState("");

      const [filters, setFilters] = useState({});

      const [sort, setSort] = useState("recommended");
  */

  return (
    <>
      {/* ======================================
          SEO
      ======================================= */}

      <SEO {...seo.hotels} />

      <CanonicalUrl />

      <StructuredData type="CollectionPage" data={seo.hotels} />

      {/* ======================================
          Hero
      ======================================= */}

      <HotelsHero />

      {/* ======================================
          Breadcrumb
      ======================================= */}

      <div className="mx-auto max-w-7xl px-6 pt-8">
        <Breadcrumbs />
      </div>

      {/* ======================================
          Search
      ======================================= */}

      <section className="mx-auto max-w-7xl px-6 py-10">
        <HotelSearch />
      </section>

      {/* ======================================
          Filters + Sort
      ======================================= */}

      <section className="mx-auto max-w-7xl px-6">
        <div className="grid gap-8 lg:grid-cols-4">
          {/* Filters */}

          <aside className="lg:col-span-1">
            <HotelFilters />
          </aside>

          {/* Hotel Listing */}

          <main className="lg:col-span-3">
            <HotelSort />

            <HotelGrid hotels={hotels} />

            <HotelPagination
              currentPage={currentPage}
              totalPages={5}
              onPageChange={setCurrentPage}
            />
          </main>
        </div>
      </section>

      {/* ======================================
          FAQ
      ======================================= */}

      <HotelsFAQ />

      {/* ======================================
          CTA
      ======================================= */}

      <HotelsCTA />
    </>
  );
}
