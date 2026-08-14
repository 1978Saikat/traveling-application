/* ==========================================================
   HomestaySort.jsx

   Purpose:
   --------
   Sorting controls for the Homestays page.

   Displays:
   • Result Count
   • Sort Dropdown

   Future Backend:
   ---------------
   Sorting will be handled by API.

========================================================== */

import { FaArrowDownWideShort } from "react-icons/fa6";

export default function HomestaySort({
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
      value: "rating",
      label: "Guest Rating",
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
      value: "popular",
      label: "Most Popular",
    },
    {
      value: "newest",
      label: "Newest Listings",
    },
    {
      value: "host-rating",
      label: "Top Rated Hosts",
    },
    {
      value: "experiences",
      label: "Best Local Experiences",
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

        md:flex-row
        md:items-center
        md:justify-between
      "
    >
      {/* Results */}

      <div>
        <h2
          className="
            text-2xl
            font-bold

            text-slate-900
          "
        >
          Available Homestays
        </h2>

        <p className="mt-1 text-slate-500">{totalResults} homestays found</p>
      </div>

      <div
        className="
            flex
            flex-wrap

            items-center

            gap-4
          "
      >
        {/* Sort */}

        <div className="flex items-center gap-3">
          <FaArrowDownWideShort
            className="
            text-xl

            text-emerald-600
          "
          />

          <label
            htmlFor="homestay-sort"
            className="
            font-medium

            text-slate-700
          "
          ></label>

          <select
            id="homestay-sort"
            value={sortBy}
            onChange={(event) => onSortChange?.(event.target.value)}
            className="
            rounded-xl

            border
            border-slate-300

            bg-white

            px-4
            py-2

            outline-none

            transition

            focus:border-emerald-600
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
    </div>
  );
}
