/* ==========================================================
   FoodFilters.jsx

   Purpose:
   --------
   Provides filtering controls for Food Packages.

   Responsibilities:
   • Price
   • Cuisine
   • Meal Type
   • Dietary Options
   • Experience Duration
   • Guest Capacity
   • Booking Policies
   • Reset filters

   Parent:
   --------
   FoodPackages.jsx

   Communication:
   ---------------
   onFilterChange(updatedFilters)

   Important:
   ----------
   This component only manages filter selections.

   It does NOT:
   • filter the package data itself
   • sort packages
   • paginate packages
   • handle food booking
   • handle date/time availability

========================================================== */

import { useState } from "react";

import {
  FaBowlFood,
  FaCalendarCheck,
  FaClock,
  FaLeaf,
  FaUsers,
} from "react-icons/fa6";

/* ==========================================================
   Filter Configuration
========================================================== */

/*
 * Keeping the options outside the component prevents
 * these arrays from being recreated on every render.
 */

const CUISINE_OPTIONS = [
  "Bengali",
  "North Indian",
  "Rajasthani",
  "South Indian",
  "Goan",
  "Mughlai",
  "Sikkimese",
  "Kerala",
];

const MEAL_TYPE_OPTIONS = ["Breakfast", "Lunch", "Dinner", "Snacks"];

const DIETARY_OPTIONS = [
  "Vegetarian",
  "Non-Vegetarian",
  "Vegetarian Options",
  "Vegan Options",
  "Jain Options",
];

const DURATION_OPTIONS = [
  "Under 1 Hour",
  "1 - 2 Hours",
  "2 - 3 Hours",
  "3+ Hours",
];

const GUEST_CAPACITY_OPTIONS = [
  "1 - 2 Guests",
  "3 - 4 Guests",
  "5 - 8 Guests",
  "9+ Guests",
];

const POLICY_OPTIONS = ["Free Cancellation", "Instant Confirmation"];

/* ==========================================================
   Initial Filter State
========================================================== */

const INITIAL_FILTERS = {
  cuisines: [],
  mealTypes: [],
  dietaryOptions: [],
  durations: [],
  guestCapacity: [],
  policies: [],
  maxPrice: 5000,
};

/* ==========================================================
   Filter Section Component
========================================================== */

/*
 * Small reusable component used for each checkbox group.
 *
 * It keeps the main JSX easier to read and prevents
 * repeating the same checkbox structure multiple times.
 */

function FilterSection({ title, category, options, icon, filters, onToggle }) {
  return (
    <div
      className="
        border-b
        border-slate-200

        pb-6

        last:border-b-0
      "
    >
      {/* ----------------------------------------------
          Section Heading
      ----------------------------------------------- */}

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

      {/* ----------------------------------------------
          Checkbox Options
      ----------------------------------------------- */}

      <div className="space-y-3">
        {options.map((option) => {
          const isChecked = filters[category].includes(option);

          return (
            <label
              key={option}
              className="
                flex
                cursor-pointer
                items-center
                gap-3

                text-sm

                text-slate-700

                transition

                hover:text-slate-900
              "
            >
              <input
                type="checkbox"
                checked={isChecked}
                onChange={() => onToggle(category, option)}
                className="
                  h-4
                  w-4

                  rounded

                  border-slate-300

                  accent-orange-600

                  focus:ring-2
                  focus:ring-orange-200
                "
              />

              <span>{option}</span>
            </label>
          );
        })}
      </div>
    </div>
  );
}

/* ==========================================================
   FoodFilters Component
========================================================== */

export default function FoodFilters({ onFilterChange }) {
  const [filters, setFilters] = useState(INITIAL_FILTERS);

  /* ========================================================
     Toggle Checkbox Filter
  ======================================================== */

  function toggleFilter(category, value) {
    setFilters((previous) => {
      const currentValues = previous[category];

      const updatedValues = currentValues.includes(value)
        ? currentValues.filter((item) => item !== value)
        : [...currentValues, value];

      const updatedFilters = {
        ...previous,

        [category]: updatedValues,
      };

      /*
       * Send the complete filter state
       * to the parent component.
       */

      onFilterChange?.(updatedFilters);

      return updatedFilters;
    });
  }

  /* ========================================================
     Price Filter
  ======================================================== */

  function handlePriceChange(event) {
    const maxPrice = Number(event.target.value);

    setFilters((previous) => {
      const updatedFilters = {
        ...previous,

        maxPrice,
      };

      /*
       * Send the updated price filter
       * to the parent component.
       */

      onFilterChange?.(updatedFilters);

      return updatedFilters;
    });
  }

  /* ========================================================
     Reset Filters
  ======================================================== */

  function resetFilters() {
    /*
     * Create a fresh object rather than sharing
     * a mutable filter reference.
     */

    const resetState = {
      cuisines: [],
      mealTypes: [],
      dietaryOptions: [],
      durations: [],
      guestCapacity: [],
      policies: [],
      maxPrice: 5000,
    };

    setFilters(resetState);

    /*
     * Tell the parent that all filters
     * have been cleared.
     */

    onFilterChange?.(resetState);
  }

  /* ========================================================
     Render
  ======================================================== */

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
      {/* ==================================================
          Header
      ================================================== */}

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

            focus:outline-none

            focus:ring-2
            focus:ring-orange-200
          "
        >
          Reset
        </button>
      </div>

      {/* ==================================================
          Filter Groups
      ================================================== */}

      <div className="space-y-8">
        {/* ================================================
            Price
        ================================================= */}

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
            aria-label="Maximum price per person"
            className="
              w-full

              cursor-pointer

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

            <span>₹{filters.maxPrice.toLocaleString("en-IN")}+</span>
          </div>
        </div>

        {/* ================================================
            Cuisine
        ================================================= */}

        <FilterSection
          title="Cuisine"
          category="cuisines"
          options={CUISINE_OPTIONS}
          icon={
            <FaBowlFood
              className="
                text-orange-600
              "
            />
          }
          filters={filters}
          onToggle={toggleFilter}
        />

        {/* ================================================
            Meal Type
        ================================================= */}

        <FilterSection
          title="Meal Type"
          category="mealTypes"
          options={MEAL_TYPE_OPTIONS}
          icon={
            <FaClock
              className="
                text-orange-600
              "
            />
          }
          filters={filters}
          onToggle={toggleFilter}
        />

        {/* ================================================
            Dietary Options
        ================================================= */}

        <FilterSection
          title="Dietary Options"
          category="dietaryOptions"
          options={DIETARY_OPTIONS}
          icon={
            <FaLeaf
              className="
                text-orange-600
              "
            />
          }
          filters={filters}
          onToggle={toggleFilter}
        />

        {/* ================================================
            Experience Duration
        ================================================= */}

        <FilterSection
          title="Experience Duration"
          category="durations"
          options={DURATION_OPTIONS}
          icon={
            <FaClock
              className="
                text-orange-600
              "
            />
          }
          filters={filters}
          onToggle={toggleFilter}
        />

        {/* ================================================
            Guest Capacity
        ================================================= */}

        <FilterSection
          title="Guest Capacity"
          category="guestCapacity"
          options={GUEST_CAPACITY_OPTIONS}
          icon={
            <FaUsers
              className="
                text-orange-600
              "
            />
          }
          filters={filters}
          onToggle={toggleFilter}
        />

        {/* ================================================
            Booking Policies
        ================================================= */}

        <FilterSection
          title="Booking Policies"
          category="policies"
          options={POLICY_OPTIONS}
          icon={
            <FaCalendarCheck
              className="
                text-orange-600
              "
            />
          }
          filters={filters}
          onToggle={toggleFilter}
        />
      </div>
    </aside>
  );
}
