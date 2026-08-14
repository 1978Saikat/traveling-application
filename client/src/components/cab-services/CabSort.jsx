/* ==========================================================
   CabSort.jsx

   Purpose:
   --------
   Sorting controls for the Cab Services page.

   Displays:
   • Result Count
   • Sort Dropdown

   Future Backend:
   ---------------
   Sorting will be handled by MongoDB/API.

========================================================== */

import { FaArrowDownWideShort } from "react-icons/fa6";

export default function CabSort({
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
      value: "availability",
      label: "Available First",
    },
    {
      value: "luxury",
      label: "Premium Vehicles",
    },
    {
      value: "newest",
      label: "Newest Added",
    },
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

        items-center

        md:flex-row
        md:items-center
        md:justify-between
      "
    >
      {/* Result Count */}

      <div>
        <h2
          className="
            text-2xl
            font-bold

            text-slate-900
          "
        >
          Available Cabs
        </h2>

        <p
          className="
            mt-1

            text-slate-500
          "
        >
          {totalResults} cab services found
        </p>
      </div>

      {/* Sort */}

      <div
        className="flex items-center gap-3 
        w-full
        sm:w-auto
        "
      >
        <label
          htmlFor="cab-sort"
          className="
            font-medium

            text-slate-700
          "
        >
          <FaArrowDownWideShort
            className="
            text-xl

            text-sky-600
          "
          />
        </label>

        <select
          id="cab-sort"
          value={sortBy}
          onChange={(event) => onSortChange?.(event.target.value)}
          className="
            rounded-xl

            border
            border-slate-300

            bg-white

            px-4
            py-3

            outline-none

            transition

            focus:border-sky-600

            w-full
          "
        >
          {sortOptions.map((option) => (
            <option
              key={option.value}
              value={option.value}
              className="text-sm"
            >
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
