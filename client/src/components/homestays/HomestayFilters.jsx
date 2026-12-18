/* ==========================================================
   HomestayFilters.jsx

   Purpose:
   --------
   Sidebar filters for the Homestays page.

   Displays:
   • Price Range
   • Property Type
   • Guest Rating
   • Amenities
   • Experiences
   • Policies

   Future Backend:
   ---------------
   Filter values will be fetched from API.

========================================================== */

import { useState } from "react";

export default function HomestayFilters() {
  const [filters, setFilters] = useState({
    propertyTypes: [],
    ratings: [],
    amenities: [],
    experiences: [],
    policies: [],
  });

  function toggleFilter(category, value) {
    setFilters((previous) => ({
      ...previous,
      [category]: previous[category].includes(value)
        ? previous[category].filter((item) => item !== value)
        : [...previous[category], value],
    }));
  }

  function FilterSection({ title, category, options }) {
    return (
      <div className="border-b border-slate-200 pb-6">
        <h3 className="mb-4 text-sm font-semibold text-slate-900">{title}</h3>

        <div className="space-y-3">
          {options.map((option) => (
            <label
              key={option}
              className="flex cursor-pointer items-center gap-3"
            >
              <input
                type="checkbox"
                checked={filters[category].includes(option)}
                onChange={() => toggleFilter(category, option)}
                className="
                  h-4
                  w-4

                  rounded

                  border-slate-300

                  text-emerald-600

                  focus:ring-emerald-500
                "
              />

              <span className="text-slate-700 text-sm">{option}</span>
            </label>
          ))}
        </div>
      </div>
    );
  }

  return (
    <aside
      className="
        rounded-3xl

        border
        border-slate-200

        bg-white

        p-6

        shadow-sm
      "
    >
      <h2
        className="
          mb-2

          text-lg
          font-bold

          text-slate-900
        "
      >
        Filters
      </h2>

      <div className="space-y-8">
        {/* Price */}

        <div className="border-b border-slate-200 pb-6">
          <h3 className="mb-4 text-sm font-semibold text-slate-900">
            Price Per Night
          </h3>

          <input
            type="range"
            min="1000"
            max="10000"
            defaultValue="5000"
            className="
              w-full

              accent-emerald-600
            "
          />

          <div className="mt-3 flex justify-between text-sm text-slate-500">
            <span>₹1,000</span>
            <span>₹10,000+</span>
          </div>
        </div>

        <FilterSection
          title="Property Type"
          category="propertyTypes"
          options={[
            "Entire Home",
            "Private Room",
            "Shared Room",
            "Farm Stay",
            "Heritage Home",
            "Mountain Cottage",
          ]}
        />

        <FilterSection
          title="Guest Rating"
          category="ratings"
          options={["9+ Exceptional", "8+ Excellent", "7+ Very Good"]}
        />

        <FilterSection
          title="Amenities"
          category="amenities"
          options={[
            "Free WiFi",
            "Breakfast",
            "Kitchen",
            "Parking",
            "Garden",
            "Mountain View",
            "Hot Water",
          ]}
        />

        <FilterSection
          title="Experiences"
          category="experiences"
          options={[
            "Bonfire",
            "Village Tour",
            "Tea Garden Walk",
            "Nature Trek",
            "Coffee Plantation",
            "Boat Ride",
            "Local Food",
          ]}
        />

        <FilterSection
          title="Policies"
          category="policies"
          options={[
            "Free Cancellation",
            "Breakfast Included",
            "Pay at Property",
            "Pet Friendly",
          ]}
        />

        {/* Reset */}

        <button
          type="button"
          onClick={() =>
            setFilters({
              propertyTypes: [],
              ratings: [],
              amenities: [],
              experiences: [],
              policies: [],
            })
          }
          className="
            w-full

            rounded-xl

            border
            border-emerald-600

            py-3

            font-semibold

            text-emerald-600

            transition
            duration-300

            hover:bg-emerald-600
            hover:text-white
          "
        >
          Reset Filters
        </button>
      </div>
    </aside>
  );
}
