/* ==========================================================
   FoodPackages.jsx

   Purpose:
   --------
   Main Food Packages listing page.

   Responsibilities:
   • SEO
   • Breadcrumbs
   • Food Hero
   • Food Search
   • Featured Food Packages
   • Filtering
   • Sorting
   • Pagination
   • Food Package Grid
   • Food CTA

   Important:
   ----------
   Food is an add-on service.

   The primary booking flow of the application is
   Hotels / Homestays.

   Food packages therefore do NOT handle:
   • Accommodation booking dates
   • Food-specific date booking
   • Food-specific time booking

========================================================== */

import { useMemo, useState } from "react";

/* ==========================================================
   Food Components
========================================================== */

import FoodHero from "@/components/food-packages/FoodHero";
import FoodSearch from "@/components/food-packages/FoodSearch";
import FoodFilters from "@/components/food-packages/FoodFilters";
import FoodSort from "@/components/food-packages/FoodSort";
import FoodGrid from "@/components/food-packages/FoodGrid";
import FeaturedFood from "@/components/food-packages/FeaturedFood";
import Pagination from "@/components/common/Pagination";
import FoodCTA from "@/components/food-packages/FoodCTA";

/* ==========================================================
   Food Data
========================================================== */

import foodPackages from "@/data/food-packages";

/* ==========================================================
   SEO Components
========================================================== */

import SEO from "@/components/seo/SEO";
import CanonicalUrl from "@/components/seo/CanonicalUrl";
import StructuredData from "@/components/seo/StructuredData";
import Breadcrumbs from "@/components/seo/Breadcrumbs";

/* ==========================================================
   Initial Filters
========================================================== */

const INITIAL_FILTERS = {
  cuisines: [],
  mealTypes: [],
  dietaryOptions: [],
  durations: [],
  guestCapacity: [],
  policies: [],
  maxPrice: 5000,
};

/* ==========================================================
   Pagination Configuration
========================================================== */

const ITEMS_PER_PAGE = 6;

/* ==========================================================
   FoodPackages Component
========================================================== */

export default function FoodPackages() {
  /* ========================================================
     State
  ======================================================== */

  const [filters, setFilters] = useState(INITIAL_FILTERS);

  const [sortBy, setSortBy] = useState("recommended");

  const [currentPage, setCurrentPage] = useState(1);

  /* ========================================================
     Filtering
  ======================================================== */

  const filteredPackages = useMemo(() => {
    return foodPackages.filter((food) => {
      /* --------------------------------------------------
           Price
        -------------------------------------------------- */

      const matchesPrice = (food.price?.current ?? 0) <= filters.maxPrice;

      /* --------------------------------------------------
           Cuisine
        -------------------------------------------------- */

      const matchesCuisine =
        filters.cuisines.length === 0 ||
        filters.cuisines.includes(food.cuisine);

      /* --------------------------------------------------
           Meal Type
        -------------------------------------------------- */

      const matchesMealType =
        filters.mealTypes.length === 0 ||
        filters.mealTypes.includes(food.mealType);

      /* --------------------------------------------------
           Dietary Options
        -------------------------------------------------- */

      const matchesDietary =
        filters.dietaryOptions.length === 0 ||
        filters.dietaryOptions.some((option) =>
          food.dietaryOptions?.includes(option),
        );

      /* --------------------------------------------------
           Duration
        -------------------------------------------------- */

      const matchesDuration =
        filters.durations.length === 0 ||
        filters.durations.some((duration) =>
          matchesDurationFilter(food.duration, duration),
        );

      /* --------------------------------------------------
           Guest Capacity
        -------------------------------------------------- */

      const matchesGuests =
        filters.guestCapacity.length === 0 ||
        filters.guestCapacity.some((capacity) =>
          matchesGuestFilter(food.guests, capacity),
        );

      /* --------------------------------------------------
           Booking Policies
        -------------------------------------------------- */

      const matchesPolicies =
        filters.policies.length === 0 ||
        filters.policies.every((policy) => {
          if (policy === "Free Cancellation") {
            return Boolean(food.freeCancellation);
          }

          if (policy === "Instant Confirmation") {
            return Boolean(food.instantConfirmation);
          }

          return true;
        });

      /* --------------------------------------------------
           Final Filter Result
        -------------------------------------------------- */

      return (
        matchesPrice &&
        matchesCuisine &&
        matchesMealType &&
        matchesDietary &&
        matchesDuration &&
        matchesGuests &&
        matchesPolicies
      );
    });
  }, [filters]);

  /* ========================================================
     Sorting
  ======================================================== */

  const sortedPackages = useMemo(() => {
    /*
     * Create a copy so that the original
     * foodPackages data is never mutated.
     */

    const packages = [...filteredPackages];

    switch (sortBy) {
      /* ----------------------------------------------------
         Price: Low to High
      ---------------------------------------------------- */

      case "price-low":
        return packages.sort(
          (a, b) => (a.price?.current ?? 0) - (b.price?.current ?? 0),
        );

      /* ----------------------------------------------------
         Price: High to Low
      ---------------------------------------------------- */

      case "price-high":
        return packages.sort(
          (a, b) => (b.price?.current ?? 0) - (a.price?.current ?? 0),
        );

      /* ----------------------------------------------------
         Highest Rated
      ---------------------------------------------------- */

      case "rating":
        return packages.sort(
          (a, b) => (b.rating?.score ?? 0) - (a.rating?.score ?? 0),
        );

      /* ----------------------------------------------------
         Most Popular
      ---------------------------------------------------- */

      case "popular":
        return packages.sort(
          (a, b) => (b.rating?.reviews ?? 0) - (a.rating?.reviews ?? 0),
        );

      /* ----------------------------------------------------
         Shortest Duration
      ---------------------------------------------------- */

      case "duration-short":
        return packages.sort(
          (a, b) =>
            getDurationMinutes(a.duration) - getDurationMinutes(b.duration),
        );

      /* ----------------------------------------------------
         Longest Duration
      ---------------------------------------------------- */

      case "duration-long":
        return packages.sort(
          (a, b) =>
            getDurationMinutes(b.duration) - getDurationMinutes(a.duration),
        );

      /* ----------------------------------------------------
         Recommended
      ---------------------------------------------------- */

      case "recommended":

      default:
        return packages;
    }
  }, [filteredPackages, sortBy]);

  /* ========================================================
     Pagination
  ======================================================== */

  const totalPages = Math.max(
    1,
    Math.ceil(sortedPackages.length / ITEMS_PER_PAGE),
  );

  /*
   * Prevent the current page from becoming
   * invalid after filtering.
   */

  const safeCurrentPage = Math.min(currentPage, totalPages);

  const startIndex = (safeCurrentPage - 1) * ITEMS_PER_PAGE;

  const paginatedPackages = sortedPackages.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE,
  );

  /* ========================================================
     Filter Handler
  ======================================================== */

  function handleFilterChange(updatedFilters) {
    setFilters(updatedFilters);

    /*
     * Always return to page 1
     * after changing filters.
     */

    setCurrentPage(1);
  }

  /* ========================================================
     Sort Handler
  ======================================================== */

  function handleSortChange(value) {
    setSortBy(value);

    /*
     * Always return to page 1
     * after changing sorting.
     */

    setCurrentPage(1);
  }

  /* ========================================================
     Page Handler
  ======================================================== */

  function handlePageChange(page) {
    /*
     * Ignore invalid page values.
     */

    if (page < 1 || page > totalPages) {
      return;
    }

    setCurrentPage(page);

    /*
     * Scroll back to the results
     * section after changing pages.
     */

    const resultsSection = document.getElementById("food-results");

    if (resultsSection) {
      window.scrollTo({
        top: resultsSection.offsetTop - 100,

        behavior: "smooth",
      });
    }
  }

  /* ========================================================
     SEO Data
  ======================================================== */

  const seoTitle = "Food Packages & Culinary Experiences | Travel";

  const seoDescription =
    "Discover authentic food packages, local cuisines and unforgettable culinary experiences across popular travel destinations.";

  /* ========================================================
     Breadcrumb Data
  ======================================================== */

  const breadcrumbData = [
    {
      name: "Home",
      url: "/",
    },

    {
      name: "Food Packages",
      url: "/food-packages",
    },
  ];

  /* ========================================================
     Structured Data
  ======================================================== */

  const structuredData = {
    "@context": "https://schema.org",

    "@type": "CollectionPage",

    name: seoTitle,

    description: seoDescription,

    url: "/food-packages",

    breadcrumb: {
      "@type": "BreadcrumbList",

      itemListElement: breadcrumbData.map((item, index) => ({
        "@type": "ListItem",

        position: index + 1,

        name: item.name,

        item: item.url,
      })),
    },
  };

  /* ========================================================
     Render
  ======================================================== */

  return (
    <>
      {/* ==================================================
          SEO
      ================================================== */}

      <SEO title={seoTitle} description={seoDescription} />

      <CanonicalUrl url="/food-packages" />

      <StructuredData data={structuredData} />

      {/* ==================================================
          Breadcrumbs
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
          Hero
      ================================================== */}

      <FoodHero />

      {/* ==================================================
          Search
      ================================================== */}

      <FoodSearch />

      {/* ==================================================
          Featured Food
      ================================================== */}
      <div className="hidden">
        <FeaturedFood foodPackages={foodPackages} />
      </div>

      {/* ==================================================
          Food Results
      ================================================== */}

      <section
        id="food-results"
        className="
          bg-slate-50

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
                Filters
            =========================================== */}

            <aside>
              <FoodFilters onFilterChange={handleFilterChange} />
            </aside>

            {/* ==========================================
                Results
            =========================================== */}

            <main className="lg:col-span-3">
              {/* ------------------------------------------
                  Sort
              ------------------------------------------- */}

              <FoodSort
                totalResults={sortedPackages.length}
                sortBy={sortBy}
                onSortChange={handleSortChange}
              />

              {/* ------------------------------------------
                  Food Grid
              ------------------------------------------- */}

              <FoodGrid foods={paginatedPackages} />

              {/* ------------------------------------------
                  Pagination
              ------------------------------------------- */}

              <Pagination
                currentPage={safeCurrentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
                variant="orange"
                scrollToTop={false}
                showPageInfo
                ariaLabel="Food packages pagination"
              />
            </main>
          </div>
        </div>
      </section>

      {/* ==================================================
          CTA
      ================================================== */}

      <FoodCTA />
    </>
  );
}

/* ==========================================================
   Helper Functions
========================================================== */

/* ==========================================================
   Get Duration in Minutes
========================================================== */

/*
 * Converts values such as:
 *
 * "1 Hour"
 * "1.5 Hours"
 * "2 Hours"
 * "2.5 Hours"
 * "3 Hours"
 *
 * into minutes.
 */

function getDurationMinutes(duration = "") {
  const value = String(duration).toLowerCase().trim();

  const hoursMatch = value.match(/(\d+(?:\.\d+)?)\s*(?:hours?|hrs?|h)/);

  const minutesMatch = value.match(/(\d+(?:\.\d+)?)\s*(?:minutes?|mins?|m)/);

  const hours = hoursMatch ? Number(hoursMatch[1]) : 0;

  const minutes = minutesMatch ? Number(minutesMatch[1]) : 0;

  return hours * 60 + minutes;
}

/* ==========================================================
   Duration Filter
========================================================== */

function matchesDurationFilter(duration = "", filter = "") {
  const minutes = getDurationMinutes(duration);

  switch (filter) {
    case "Under 1 Hour":
      return minutes < 60;

    case "1 - 2 Hours":
      return minutes >= 60 && minutes <= 120;

    case "2 - 3 Hours":
      return minutes > 120 && minutes <= 180;

    case "3+ Hours":
      return minutes > 180;

    default:
      return true;
  }
}

/* ==========================================================
   Guest Capacity Filter
========================================================== */

function matchesGuestFilter(guests = {}, filter = "") {
  const min = Number(guests?.min ?? 0);

  const max = Number(guests?.max ?? min);

  switch (filter) {
    case "1 - 2 Guests":
      return min <= 2 && max >= 1;

    case "3 - 4 Guests":
      return min <= 4 && max >= 3;

    case "5 - 8 Guests":
      return min <= 8 && max >= 5;

    case "9+ Guests":
      return max >= 9;

    default:
      return true;
  }
}
