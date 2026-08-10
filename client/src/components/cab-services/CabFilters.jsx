/* ==========================================================
   CabFilters.jsx

   Purpose:
   --------
   Sidebar filters for Cab Services.

   Displays:
   • Price Range
   • Vehicle Type
   • Trip Type
   • Seating Capacity
   • Fuel Type
   • Features
   • Policies

   Future Backend:
   ---------------
   Filter values will be fetched from MongoDB/API.

========================================================== */

import { useState } from "react";

export default function CabFilters() {
  const [filters, setFilters] = useState({
    vehicleTypes: [],
    tripTypes: [],
    seating: [],
    fuelTypes: [],
    features: [],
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
        <h3 className="mb-4 text-lg font-semibold text-slate-900">{title}</h3>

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

                  text-sky-600

                  focus:ring-sky-500
                "
              />

              <span className="text-slate-700">{option}</span>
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
          mb-8

          text-2xl
          font-bold

          text-slate-900
        "
      >
        Filters
      </h2>

      <div className="space-y-8">
        {/* Price */}

        <div className="border-b border-slate-200 pb-6">
          <h3 className="mb-4 text-lg font-semibold text-slate-900">
            Price Per Trip
          </h3>

          <input
            type="range"
            min="500"
            max="10000"
            defaultValue="5000"
            className="
              w-full

              accent-sky-600
            "
          />

          <div className="mt-3 flex justify-between text-sm text-slate-500">
            <span>₹500</span>
            <span>₹10,000+</span>
          </div>
        </div>

        <FilterSection
          title="Vehicle Type"
          category="vehicleTypes"
          options={[
            "Hatchback",
            "Sedan",
            "SUV",
            "Luxury",
            "Tempo Traveller",
            "Mini Bus",
          ]}
        />

        <FilterSection
          title="Trip Type"
          category="tripTypes"
          options={[
            "Airport Transfer",
            "One Way",
            "Round Trip",
            "Local Rental",
            "Outstation",
          ]}
        />

        <FilterSection
          title="Seating Capacity"
          category="seating"
          options={[
            "4 Seater",
            "5 Seater",
            "6 Seater",
            "7 Seater",
            "12+ Seater",
          ]}
        />

        <FilterSection
          title="Fuel Type"
          category="fuelTypes"
          options={["Petrol", "Diesel", "CNG", "Electric"]}
        />

        <FilterSection
          title="Features"
          category="features"
          options={[
            "Air Conditioning",
            "GPS",
            "Music System",
            "Charging Port",
            "Child Seat",
            "Wheelchair Accessible",
          ]}
        />

        <FilterSection
          title="Policies"
          category="policies"
          options={[
            "Driver Included",
            "Free Cancellation",
            "Instant Confirmation",
            "24×7 Support",
          ]}
        />

        {/* Reset */}

        <button
          type="button"
          onClick={() =>
            setFilters({
              vehicleTypes: [],
              tripTypes: [],
              seating: [],
              fuelTypes: [],
              features: [],
              policies: [],
            })
          }
          className="
            w-full

            rounded-xl

            border
            border-sky-600

            py-3

            font-semibold

            text-sky-600

            transition
            duration-300

            hover:bg-sky-600
            hover:text-white
          "
        >
          Reset Filters
        </button>
      </div>
    </aside>
  );
}
