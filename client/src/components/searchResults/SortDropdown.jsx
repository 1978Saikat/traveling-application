import { FaArrowDownWideShort } from "react-icons/fa6";

const sortOptions = [
  { label: "Recommended", value: "recommended" },
  { label: "Price: Low to High", value: "price-low" },
  { label: "Price: High to Low", value: "price-high" },
  { label: "Highest Rated", value: "rating" },
  { label: "Most Reviewed", value: "reviews" },
  { label: "Newest First", value: "newest" },
  { label: "Best Discount", value: "discount" },
];

export default function SortDropdown({
  sortBy = "recommended",
  onSortChange,
  totalProperties = 0,
  showingFrom = 0,
  showingTo = 0,
}) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
      {/* Property Count */}

      <div>
        <p className="text-sm text-slate-600">
          Showing{" "}
          <span className="font-semibold text-slate-900">
            {showingFrom}-{showingTo}
          </span>{" "}
          of{" "}
          <span className="font-semibold text-slate-900">
            {totalProperties}
          </span>{" "}
          properties
        </p>
      </div>

      {/* Sort Dropdown */}

      <div className="flex items-center gap-3">
        <label
          htmlFor="sort-properties"
          className="hidden text-sm font-medium text-slate-600 sm:block"
        >
          Sort By:
        </label>

        <div className="relative">
          <FaArrowDownWideShort className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 sm:hidden" />

          <select
            id="sort-properties"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className="cursor-pointer appearance-none rounded-lg border border-slate-200 bg-white py-2.5 pl-3 pr-9 text-sm font-medium text-slate-700 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100 sm:min-w-52 sm:pl-4"
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          {/* Dropdown Arrow */}

          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-500">
            ▼
          </span>
        </div>
      </div>
    </div>
  );
}
