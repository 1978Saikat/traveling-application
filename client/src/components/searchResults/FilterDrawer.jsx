import { FaXmark, FaFilter } from "react-icons/fa6";

import PropertyTypeFilter from "./filters/PropertyTypeFilter";
import PriceRangeFilter from "./filters/PriceRangeFilter";
import StarRatingFilter from "./filters/StarRatingFilter";
import GuestRatingFilter from "./filters/GuestRatingFilter";
import FacilitiesFilter from "./filters/FacilitiesFilter";
import MealPlanFilter from "./filters/MealPlanFilter";
import CancellationPolicyFilter from "./filters/CancellationPolicyFilter";

export default function FilterDrawer({
  isOpen,
  onClose,
  filters,
  onFilterChange,
  onApply,
  onClear,
}) {
  if (!isOpen) return null;

  const handleApply = () => {
    onApply();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />

      {/* Drawer */}
      <div className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <div className="flex items-center gap-3">
            <FaFilter className="text-sky-600" />

            <h2 className="text-lg font-bold text-slate-900">Filters</h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
            aria-label="Close filters"
          >
            <FaXmark className="text-xl" />
          </button>
        </div>

        {/* Filter Content */}
        <div className="flex-1 space-y-7 overflow-y-auto p-5">
          <PropertyTypeFilter
            value={filters.propertyTypes}
            onChange={(value) => onFilterChange("propertyTypes", value)}
          />

          <PriceRangeFilter
            maxPrice={filters.maxPrice}
            onChange={(value) => onFilterChange("maxPrice", value)}
          />

          <StarRatingFilter
            value={filters.starRatings}
            onChange={(value) => onFilterChange("starRatings", value)}
          />

          <GuestRatingFilter
            value={filters.guestRatings}
            onChange={(value) => onFilterChange("guestRatings", value)}
          />

          <FacilitiesFilter
            value={filters.facilities}
            onChange={(value) => onFilterChange("facilities", value)}
          />

          <MealPlanFilter
            value={filters.mealPlans}
            onChange={(value) => onFilterChange("mealPlans", value)}
          />

          <CancellationPolicyFilter
            value={filters.cancellationPolicies}
            onChange={(value) => onFilterChange("cancellationPolicies", value)}
          />
        </div>

        {/* Footer */}
        <div className="flex gap-3 border-t border-slate-200 p-5">
          <button
            type="button"
            onClick={onClear}
            className="flex-1 rounded-xl border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Clear All
          </button>

          <button
            type="button"
            onClick={handleApply}
            className="flex-1 rounded-xl bg-sky-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-sky-700"
          >
            Apply Filters
          </button>
        </div>
      </div>
    </div>
  );
}
