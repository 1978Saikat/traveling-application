/* ==========================================================
   FacilitiesFilter.jsx

   Purpose:
   --------
   Displays the Facilities filter used in the
   Search page.

   Used By:
   --------
   • FilterSidebar
   • FilterDrawer

========================================================== */
import FilterSection from "./FilterSection";
import { facilities } from "@/data/filters";

export default function FacilitiesFilter() {
  return (
    <FilterSection title="Facilities">

      {/* ======================================
          Facilities List
      ======================================= */}

      <div className="mt-5 space-y-4">
        {facilities.map((facility) => {
          const Icon = facility.icon;

          return (
            <label
              key={facility.id}
              className="
                flex
                cursor-pointer
                items-center
                gap-3
                select-none
              "
            >
              {/* Checkbox */}

              <input
                type="checkbox"
                value={facility.id}
                className="
                  h-5
                  w-5
                  rounded
                  accent-sky-600
                "
              />

              {/* Icon */}

              <Icon
                className="
                  text-lg
                  text-sky-600
                "
              />

              {/* Facility Name */}

              <span
                className="
                  text-base
                  text-slate-700
                "
              >
                {facility.name}
              </span>
            </label>
          );
        })}
      </div>
    </FilterSection>
  );
}
