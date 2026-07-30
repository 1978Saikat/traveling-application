/* ==========================================================
   StarRatingFilter.jsx

   Purpose:
   --------
   Displays the Star Rating filter used in the
   Search page.

   Used By:
   --------
   • FilterSidebar
   • FilterDrawer

========================================================== */

import { starRatings } from "@/data/filters";
import FilterSection from "./FilterSection";

export default function StarRatingFilter() {
  return (
    <FilterSection title="Star Rating">
      

      {/* ======================================
          Rating List
      ======================================= */}

      <div className="mt-5">
        {starRatings.map((rating) => (
          <label
            key={rating.id}
            className="
              flex
              cursor-pointer
              select-none
              items-center
              gap-3
            "
          >
            {/* Checkbox */}

            <input
              type="checkbox"
              value={rating.id}
              className="
                h-5
                w-5
                rounded
                accent-sky-600
              "
            />

            {/* Label */}

            <span
              className="
                text-base
                text-slate-700
              "
            >
              {rating.label}
            </span>
          </label>
        ))}
      </div>
    </FilterSection>
  );
}
