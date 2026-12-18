import PropertyTypeFilter from "./filters/PropertyTypeFilter";
import PriceRangeFilter from "./filters/PriceRangeFilter";
import StarRatingFilter from "./filters/StarRatingFilter";
import GuestRatingFilter from "./filters/GuestRatingFilter";
import FacilitiesFilter from "./filters/FacilitiesFilter";
import MealPlanFilter from "./filters/MealPlanFilter";
import CancellationPolicyFilter from "./filters/CancellationPolicyFilter";

export default function FilterSidebar({
  filters,
  onFilterChange,
  onApply,
  onClear,
}) {
  return (
    <aside className="sticky top-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-lg font-bold text-slate-900">Filters</h2>

        <button
          type="button"
          onClick={onClear}
          className="text-sm font-medium text-sky-600 hover:text-sky-700"
        >
          Clear All
        </button>
      </div>

      <div className="space-y-7">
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

      <button
        type="button"
        onClick={onApply}
        className="mt-8 w-full rounded-xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-700"
      >
        Apply Filters
      </button>
    </aside>
  );
}
