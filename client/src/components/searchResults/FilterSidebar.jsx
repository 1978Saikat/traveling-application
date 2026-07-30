/* ==========================================================
   FilterSidebar.jsx

   Purpose:
   --------
   Desktop sidebar containing all hotel filters.

   This component combines reusable filter
   components used across the Search page.

   Used In:
   --------
   • Search.jsx

   Future Enhancements:
   --------------------
   • React Hook Form
   • Backend Integration
   • Filter Reset
   • Saved Filter Preferences

========================================================== */

import { useState } from "react";

import PropertyTypeFilter from "./filters/PropertyTypeFilter";
import PriceRangeFilter from "./filters/PriceRangeFilter";
import StarRatingFilter from "./filters/StarRatingFilter";
import GuestRatingFilter from "./filters/GuestRatingFilter";
import FacilitiesFilter from "./filters/FacilitiesFilter";
import MealPlanFilter from "./filters/MealPlanFilter";
import CancellationPolicyFilter from "./filters/CancellationPolicyFilter";

export default function FilterSidebar() {
  /* ==========================================
      Shared Price State

      Later this state will come from:

      • React Hook Form
      • Context API
      • Redux
      • Backend Filters
  ========================================== */

  const [maxPrice, setMaxPrice] = useState(10000);

  return (
    <aside
      className="
        sticky
        top-28

        rounded-3xl

        border
        border-gray-200

        bg-white

        p-6

        shadow-sm
      "
    >
      {/* ======================================
          Sidebar Heading
      ======================================= */}

      <h2
        className="
          text-2xl
          font-bold
          text-slate-900
        "
      >
        Filters
      </h2>

      {/* ======================================
          Property Type
      ======================================= */}

      <div className="mt-8">
        <PropertyTypeFilter />
      </div>

      <hr className="my-8 border-gray-200" />

      {/* ======================================
          Price Range
      ======================================= */}

      <PriceRangeFilter maxPrice={maxPrice} setMaxPrice={setMaxPrice} />

      <hr className="my-8 border-gray-200" />

      {/* ======================================
          Star Rating
      ======================================= */}

      <StarRatingFilter />

      <hr className="my-8 border-gray-200" />

      {/* ======================================
          Guest Rating
      ======================================= */}

      <GuestRatingFilter />

      <hr className="my-8 border-gray-200" />

      {/* ======================================
          Facilities
      ======================================= */}

      <FacilitiesFilter />

      <hr className="my-8 border-gray-200" />

      {/* ======================================
          Meal Plan
      ======================================= */}

      <MealPlanFilter />

      <hr className="my-8 border-gray-200" />

      {/* ======================================
          Cancellation Policy
      ======================================= */}

      <CancellationPolicyFilter />

      {/* ======================================
          Apply Button

          Later this will trigger:

          • Backend Search
          • URL Query Parameters
          • React Hook Form Submit
      ======================================= */}

      <button
        type="button"
        className="
          mt-10
          w-full

          rounded-xl

          bg-sky-600

          py-3

          font-semibold
          text-white

          transition
          duration-300

          hover:bg-sky-700
        "
      >
        Apply Filters
      </button>
    </aside>
  );
}
