/* ==========================================================
   FoodPackages.jsx

   Purpose:
   --------
   Main Food Packages listing page.

   Responsibilities:
   • SEO
   • Hero section
   • Food package search
   • Filtering
   • Sorting
   • Featured packages
   • Food package grid
   • Pagination
   • CTA

========================================================== */

import { useEffect, useMemo, useState } from "react";

import FoodHero from "@/components/food-packages/FoodHero";
import FoodSearch from "@/components/food-packages/FoodSearch";
import FoodFilters from "@/components/food-packages/FoodFilters";
import FoodSort from "@/components/food-packages/FoodSort";
import FoodGrid from "@/components/food-packages/FoodGrid";
import FeaturedFood from "@/components/food-packages/FeaturedFood";
import FoodPagination from "@/components/food-packages/FoodPagination";
import FoodCTA from "@/components/food-packages/FoodCTA";

import foodPackages from "@/data/food-packages";

// SEO components
import SEO from "@/components/seo/SEO";
import CanonicalUrl from "@/components/seo/CanonicalUrl";
import StructuredData from "@/components/seo/StructuredData";
import Breadcrumbs from "@/components/seo/Breadcrumbs";

export default function FoodPackages() {
  /* ========================================================
     State
  ======================================================== */

  const [filters, setFilters] = useState({
    cuisines: [],
    mealTypes: [],
    dietaryOptions: [],
    durations: [],
    guestCapacity: [],
    policies: [],
    maxPrice: 5000,
  });

  const [searchData, setSearchData] = useState({
    destination: "",
    date: "",
    time: "",
    mealType: "Any Meal",
    guests: 1,
    cuisine: "Any Cuisine",
  });

  const [sortBy, setSortBy] = useState("recommended");

  const [currentPage, setCurrentPage] = useState(1);

  /* ========================================================
     Pagination Configuration
  ======================================================== */

  const itemsPerPage = 6;

  /* ========================================================
     Filtering
  ======================================================== */

  const filteredPackages = useMemo(() => {
    return foodPackages.filter((food) => {
      /* ------------------------------------------
         Destination
      ------------------------------------------ */
      const matchesDestination =
        !searchData.destination ||
        food.destination
          ?.toLowerCase()
          .includes(searchData.destination.toLowerCase().trim());

      /* ------------------------------------------
         Price
      ------------------------------------------ */

      const matchesPrice = (food.price?.current ?? 0) <= filters.maxPrice;

      /* ------------------------------------------
         Cuisine
      ------------------------------------------ */

      const matchesCuisine =
        filters.cuisines.length === 0 ||
        filters.cuisines.includes(food.cuisine);

      /* ------------------------------------------
         Meal Type
      ------------------------------------------ */

      const matchesMealType =
        filters.mealTypes.length === 0 ||
        filters.mealTypes.includes(food.mealType);

      /* ------------------------------------------
         Dietary Options
      ------------------------------------------ */

      const matchesDietary =
        filters.dietaryOptions.length === 0 ||
        filters.dietaryOptions.some((option) =>
          food.dietaryOptions?.includes(option),
        );

      /* ------------------------------------------
         Duration
      ------------------------------------------ */

      const matchesDuration =
        filters.durations.length === 0 ||
        filters.durations.some((duration) =>
          matchesDurationFilter(food.duration, duration),
        );

      /* ------------------------------------------
         Guest Capacity
      ------------------------------------------ */

      const matchesGuests =
        filters.guestCapacity.length === 0 ||
        filters.guestCapacity.some((capacity) =>
          matchesGuestFilter(food.guests, capacity),
        );

      /* ------------------------------------------
         Booking Policies
      ------------------------------------------ */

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

      /* ------------------------------------------
         Final Filter Result
      ------------------------------------------ */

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
    const packages = [...filteredPackages];

    switch (sortBy) {
      /* ------------------------------------------
         Price: Low to High
      ------------------------------------------ */

      case "price-low":
        return packages.sort(
          (a, b) => (a.price?.current ?? 0) - (b.price?.current ?? 0),
        );

      /* ------------------------------------------
         Price: High to Low
      ------------------------------------------ */

      case "price-high":
        return packages.sort(
          (a, b) => (b.price?.current ?? 0) - (a.price?.current ?? 0),
        );

      /* ------------------------------------------
         Highest Rated
      ------------------------------------------ */

      case "rating":
        return packages.sort(
          (a, b) => (b.rating?.score ?? 0) - (a.rating?.score ?? 0),
        );

      /* ------------------------------------------
         Most Popular
      ------------------------------------------ */

      case "popular":
        return packages.sort(
          (a, b) => (b.rating?.reviews ?? 0) - (a.rating?.reviews ?? 0),
        );

      /* ------------------------------------------
         Duration: Shortest
      ------------------------------------------ */

      case "duration-short":
        return packages.sort(
          (a, b) =>
            getDurationMinutes(a.duration) - getDurationMinutes(b.duration),
        );

      /* ------------------------------------------
         Duration: Longest
      ------------------------------------------ */

      case "duration-long":
        return packages.sort(
          (a, b) =>
            getDurationMinutes(b.duration) - getDurationMinutes(a.duration),
        );

      /* ------------------------------------------
         Recommended
      ------------------------------------------ */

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
    Math.ceil(sortedPackages.length / itemsPerPage),
  );

  /*
   * If filtering reduces the number of pages,
   * make sure the current page remains valid.
   */

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const startIndex = (currentPage - 1) * itemsPerPage;

  const paginatedPackages = sortedPackages.slice(
    startIndex,
    startIndex + itemsPerPage,
  );

  /* ========================================================
     Filter Handler Search
  ======================================================== */

  function handleSearch(data) {
    setSearchData(data);
    setCurrentPage(1);
  }

  /* ========================================================
     Filter Handler
  ======================================================== */

  function handleFilterChange(updatedFilters) {
    setFilters(updatedFilters);

    /*
     * Whenever filters change,
     * return to page 1.
     */

    setCurrentPage(1);
  }

  /* ========================================================
     Sort Handler
  ======================================================== */

  function handleSortChange(value) {
    setSortBy(value);

    /*
     * Whenever sorting changes,
     * return to page 1.
     */

    setCurrentPage(1);
  }

  /* ========================================================
     Page Handler
  ======================================================== */

  function handlePageChange(page) {
    setCurrentPage(page);

    /*
     * Scroll smoothly back to
     * the results section.
     */

    document.getElementById("food-results")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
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

      <div
        className="
          mx-auto

          max-w-7xl

          px-6

          pt-6
        "
      >
        <Breadcrumbs items={breadcrumbData} />
      </div>

      {/* ==================================================
          Hero
      ================================================== */}

      <FoodHero />

      {/* ==================================================
          Search
      ================================================== */}

      <FoodSearch onSearch={handleSearch} />

      {/* ==================================================
          Featured Food
      ================================================== */}

      <FeaturedFood foodPackages={foodPackages} />

      {/* ==================================================
          Results
      ================================================== */}

      <section
        id="food-results"
        className="
          bg-slate-50

          py-16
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

              lg:grid-cols-[280px_1fr]

              xl:grid-cols-[300px_1fr]
            "
          >
            {/* ==========================================
                Filters
            =========================================== */}

            <div>
              <FoodFilters onFilterChange={handleFilterChange} />
            </div>

            {/* ==========================================
                Results
            =========================================== */}

            <div>
              <FoodSort
                totalResults={sortedPackages.length}
                sortBy={sortBy}
                onSortChange={handleSortChange}
              />

              <FoodGrid foodPackages={paginatedPackages} />

              <FoodPagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            </div>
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

/*
 * Convert common duration strings
 * into approximate minutes.
 *
 * Examples:
 *
 * "1 Hour"       → 60
 * "1.5 Hours"   → 90
 * "2 Hours"     → 120
 * "2.5 Hours"   → 150
 */

function getDurationMinutes(duration = "") {
  const value = duration.toLowerCase().trim();

  const hoursMatch = value.match(/(\d+(?:\.\d+)?)\s*(?:hours?|hrs?|h)/);

  const minutesMatch = value.match(/(\d+(?:\.\d+)?)\s*(?:minutes?|mins?|m)/);

  const hours = hoursMatch ? Number(hoursMatch[1]) : 0;

  const minutes = minutesMatch ? Number(minutesMatch[1]) : 0;

  return hours * 60 + minutes;
}

/*
 * Match duration filter.
 */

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

/*
 * Match guest capacity filter.
 */

function matchesGuestFilter(guests = {}, filter = "") {
  const min = Number(guests.min ?? 0);

  const max = Number(guests.max ?? min);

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
