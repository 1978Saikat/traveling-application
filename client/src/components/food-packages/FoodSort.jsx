/* ==========================================================
   FoodSort.jsx

   Purpose:
   --------
   Sorting controls for Food Packages.

   Displays:
   • Result count
   • Sort options

   Future Backend:
   ---------------
   Sorting can later be handled by the
   Food Packages API / MongoDB.

========================================================== */

import { FaArrowDownWideShort } from "react-icons/fa6";

export default function FoodSort({
  totalResults = 0,
  sortBy = "recommended",
  onSortChange,
}) {
  const sortOptions = [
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
      label: "Customer Rating",
    },
    {
      value: "popular",
      label: "Most Popular",
    },
    {
      value: "duration-short",
      label: "Shortest Experience",
    },
    {
      value: "duration-long",
      label: "Longest Experience",
    },
    // {
    //   value: "newest",
    //   label: "Newest Added",
    // },
  ];

  return (
    <div
      className="
        mb-8

        flex
        flex-col

        gap-4

        rounded-2xl

        border
        border-slate-200

        bg-white

        p-5

        shadow-sm

        md:flex-row
        md:items-center
        md:justify-between
      "
    >
      {/* ======================================
          Result Information
      ======================================= */}

      <div>
        <h2
          className="
            text-2xl
            font-bold

            text-slate-900
          "
        >
          Food Experiences
        </h2>

        <p
          className="
            mt-1

            text-slate-500
          "
        >
          {totalResults} food packages found
        </p>
      </div>

      {/* ======================================
          Sort
      ======================================= */}

      <div
        className="
          flex
          items-center
          gap-3
        "
      >
        <FaArrowDownWideShort
          className="
            text-xl

            text-orange-600
          "
          aria-hidden="true"
        />

        <label
          htmlFor="food-sort"
          className="
            whitespace-nowrap

            font-medium

            text-slate-700
          "
        >
          Sort By
        </label>

        <select
          id="food-sort"
          value={sortBy}
          onChange={(event) => onSortChange?.(event.target.value)}
          className="
            rounded-xl

            border
            border-slate-300

            bg-white

            px-4
            py-3

            text-slate-700

            outline-none

            transition

            focus:border-orange-500
            focus:ring-2
            focus:ring-orange-100
          "
        >
          {sortOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
