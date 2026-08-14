/* ==========================================================
   FoodSort.jsx

   Purpose:
   --------
   Provides sorting controls for Food Packages.

   Responsibilities:
   • Display total result count
   • Display sorting options
   • Notify parent when sorting changes

   Parent:
   --------
   FoodPackages.jsx

   Communication:
   ---------------
   onSortChange(sortValue)

   Important:
   ----------
   This component does NOT sort the package data itself.
   FoodPackages.jsx owns the sorting logic.

========================================================== */

import { FaArrowDownWideShort, FaStar } from "react-icons/fa6";

/* ==========================================================
   Sort Options
========================================================== */

const SORT_OPTIONS = [
  {
    value: "recommended",
    label: "Recommended",
  },
  {
    value: "price-low",
    label: "Price: Low to High",
  },
  {
    value: "price-high",
    label: "Price: High to Low",
  },
  {
    value: "rating",
    label: "Highest Rated",
  },
  {
    value: "popular",
    label: "Most Popular",
  },
  {
    value: "duration-short",
    label: "Shortest Duration",
  },
  {
    value: "duration-long",
    label: "Longest Duration",
  },
];

/* ==========================================================
   FoodSort Component
========================================================== */

export default function FoodSort({
  totalResults = 0,
  sortBy = "recommended",
  onSortChange,
}) {
  function handleChange(event) {
    onSortChange?.(event.target.value);
  }

  return (
    <div
      className="
        mb-6

        flex
        flex-col
        gap-4

        rounded-2xl

        border
        border-slate-200

        bg-white

        p-4

        sm:flex-row
        sm:items-center
        sm:justify-between
      "
    >
      {/* ==================================================
          Results Information
      ================================================== */}

      <div>
        <p
          className="
            text-sm
            text-slate-500
          "
        >
          Showing
        </p>

        <p
          className="
            text-lg
            font-bold

            text-slate-900
          "
        >
          {totalResults} {totalResults === 1 ? "Food Package" : "Food Packages"}
        </p>
      </div>

      {/* ==================================================
          Sort Control
      ================================================== */}

      <div
        className="
          flex
          items-center
          gap-3
        "
      >
        <label
          htmlFor="food-sort"
          className="
            font-medium

            text-slate-700
          "
        >
          <FaArrowDownWideShort
            className="
              text-xl
              text-orange-600
            "
          />
        </label>

        <select
          id="food-sort"
          value={sortBy}
          onChange={handleChange}
          className="
            rounded-xl

            border
            border-orange-500

            bg-white

            px-4
            py-3

            outline-none

            transition

            focus:border-orange-600

            w-full
          "
        >
          {SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
