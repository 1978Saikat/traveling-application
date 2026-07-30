/* ==========================================================
   PropertyTypeFilter.jsx
========================================================== */

import { propertyTypes } from "@/data/filters";
import FilterSection from "./FilterSection";

export default function PropertyTypeFilter() {
  return (
    <FilterSection title="Property Type">
      {/* ======================================
          Property List
      ======================================= */}

      <div className="mt-5">
        {propertyTypes.map((type) => (
          <label
            key={type.id}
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
              value={type.id}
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
              {type.name}
            </span>
          </label>
        ))}
      </div>
    </FilterSection>
  );
}
