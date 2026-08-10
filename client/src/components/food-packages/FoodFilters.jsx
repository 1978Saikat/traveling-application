/* ==========================================================
   FoodFilters.jsx

   Purpose:
   --------
   Filters for Food Packages.

   Displays:
   • Price Range
   • Cuisine
   • Meal Type
   • Dietary Options
   • Duration
   • Guest Capacity
   • Booking Policies

   Future Backend:
   ---------------
   Filter values can later be connected to the
   Food Packages API / MongoDB.

========================================================== */

import { useState } from "react";

import {
  FaBowlFood,
  FaCalendarCheck,
  FaClock,
  FaLeaf,
  FaUsers,
} from "react-icons/fa6";

export default function FoodFilters({ onFilterChange }) {
  const initialFilters = {
    cuisines: [],
    mealTypes: [],
    dietaryOptions: [],
    durations: [],
    guestCapacity: [],
    policies: [],
    maxPrice: 5000,
  };

  const [filters, setFilters] = useState(initialFilters);

  /* ======================================
      Toggle Checkbox
  ======================================= */

  function toggleFilter(category, value) {
    setFilters((previous) => {
      const updatedValues = previous[category].includes(value)
        ? previous[category].filter((item) => item !== value)
        : [...previous[category], value];

      const updatedFilters = {
        ...previous,
        [category]: updatedValues,
      };

      onFilterChange?.(updatedFilters);

      return updatedFilters;
    });
  }

  /* ======================================
      Price Change
  ======================================= */

  function handlePriceChange(event) {
    const maxPrice = Number(event.target.value);

    const updatedFilters = {
      ...filters,
      maxPrice,
    };

    setFilters(updatedFilters);

    onFilterChange?.(updatedFilters);
  }

  /* ======================================
      Filter Section
  ======================================= */

  function FilterSection({ title, category, options, icon }) {
    return (
      <div
        className="
          border-b
          border-slate-200

          pb-6
        "
      >
        <h3
          className="
            mb-4

            flex
            items-center
            gap-2

            text-lg
            font-bold

            text-slate-900
          "
        >
          {icon}

          {title}
        </h3>

        <div className="space-y-3">
          {options.map((option) => (
            <label
              key={option}
              className="
                flex
                cursor-pointer
                items-center
                gap-3

                text-slate-700
              "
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

                  accent-orange-600
                "
              />

              <span>{option}</span>
            </label>
          ))}
        </div>
      </div>
    );
  }

  /* ======================================
      Reset
  ======================================= */

  function resetFilters() {
    setFilters(initialFilters);

    onFilterChange?.(initialFilters);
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
      {/* ======================================
          Header
      ======================================= */}

      <div
        className="
          mb-8

          flex
          items-center
          justify-between
        "
      >
        <h2
          className="
            text-2xl
            font-bold

            text-slate-900
          "
        >
          Filters
        </h2>

        <button
          type="button"
          onClick={resetFilters}
          className="
            text-sm
            font-semibold

            text-orange-600

            transition

            hover:text-orange-700
          "
        >
          Reset
        </button>
      </div>

      <div className="space-y-8">
        {/* ======================================
            Price
        ======================================= */}

        <div
          className="
            border-b
            border-slate-200

            pb-6
          "
        >
          <h3
            className="
              mb-4

              text-lg
              font-bold

              text-slate-900
            "
          >
            Price Per Person
          </h3>

          <input
            type="range"
            min="300"
            max="5000"
            step="100"
            value={filters.maxPrice}
            onChange={handlePriceChange}
            className="
              w-full

              accent-orange-600
            "
          />

          <div
            className="
              mt-3

              flex
              items-center
              justify-between

              text-sm
              text-slate-500
            "
          >
            <span>₹300</span>

            <span>Up to ₹{filters.maxPrice.toLocaleString()}</span>
          </div>
        </div>

        {/* ======================================
            Cuisine
        ======================================= */}

        <FilterSection
          title="Cuisine"
          category="cuisines"
          icon={<FaBowlFood className="text-orange-600" />}
          options={[
            "Bengali",
            "North Indian",
            "Rajasthani",
            "South Indian",
            "Goan",
            "Mughlai",
            "Sikkimese",
            "Kerala",
          ]}
        />

        {/* ======================================
            Meal Type
        ======================================= */}

        <FilterSection
          title="Meal Type"
          category="mealTypes"
          icon={<FaClock className="text-orange-600" />}
          options={["Breakfast", "Lunch", "Dinner", "Snacks"]}
        />

        {/* ======================================
            Dietary Options
        ======================================= */}

        <FilterSection
          title="Dietary Options"
          category="dietaryOptions"
          icon={<FaLeaf className="text-orange-600" />}
          options={[
            "Vegetarian",
            "Non-Vegetarian",
            "Vegetarian Options",
            "Vegan Options",
            "Jain Options",
          ]}
        />

        {/* ======================================
            Duration
        ======================================= */}

        <FilterSection
          title="Experience Duration"
          category="durations"
          icon={<FaClock className="text-orange-600" />}
          options={["Under 1 Hour", "1 - 2 Hours", "2 - 3 Hours", "3+ Hours"]}
        />

        {/* ======================================
            Guest Capacity
        ======================================= */}

        <FilterSection
          title="Guest Capacity"
          category="guestCapacity"
          icon={<FaUsers className="text-orange-600" />}
          options={[
            "1 - 2 Guests",
            "3 - 4 Guests",
            "5 - 8 Guests",
            "9+ Guests",
          ]}
        />

        {/* ======================================
            Policies
        ======================================= */}

        <FilterSection
          title="Booking Policies"
          category="policies"
          icon={<FaCalendarCheck className="text-orange-600" />}
          options={["Free Cancellation", "Instant Confirmation"]}
        />
      </div>
    </aside>
  );
}
