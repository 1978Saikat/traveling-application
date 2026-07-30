/* ==========================================================
   GuestRatingFilter.jsx

   Purpose:
   --------
   Displays the Guest Rating filter used in the
   Search page.

   Used By:
   --------
   • FilterSidebar
   • FilterDrawer

========================================================== */
import FilterSection from "./FilterSection";
import { guestRatings } from "@/data/filters";

export default function GuestRatingFilter() {
  return (
    <FilterSection title="Guest Rating">

      {/* ======================================
          Rating List
      ======================================= */}

      <div className="mt-5 space-y-4">
        {guestRatings.map((rating) => (
          <label
            key={rating.id}
            className="
              flex
              cursor-pointer
              items-start
              gap-3
              select-none
            "
          >
            {/* Checkbox */}

            <input
              type="checkbox"
              value={rating.id}
              className="
                mt-1
                h-5
                w-5
                rounded
                accent-sky-600
              "
            />

            {/* Rating Information */}

            <div>
              <p
                className="
                  font-medium
                  text-slate-800
                "
              >
                {rating.label}
              </p>

              <p
                className="
                  text-sm
                  text-slate-500
                "
              >
                {rating.description}
              </p>
            </div>
          </label>
        ))}
      </div>
    </FilterSection>
  );
}
