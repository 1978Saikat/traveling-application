/* ==========================================================
   FoodGrid.jsx

   Purpose:
   --------
   Displays a collection of Food Packages in a responsive
   grid.

   Responsibilities:
   • Receive food packages from the parent
   • Render FoodCard for each package
   • Handle empty results state

   Parent:
   --------
   FoodPackages.jsx

   Important:
   ----------
   This component does NOT:
   • filter packages
   • sort packages
   • paginate packages
   • fetch data
   • handle booking
   • handle date/time
========================================================== */

import { FaBowlFood } from "react-icons/fa6";

import FoodCard from "./FoodCard";

/* ==========================================================
   FoodGrid Component
========================================================== */

export default function FoodGrid({ foods = [] }) {
  /* --------------------------------------------------------
     Empty State
  -------------------------------------------------------- */

  if (foods.length === 0) {
    return (
      <div
        className="
          flex
          min-h-80

          flex-col
          items-center
          justify-center

          rounded-3xl

          border
          border-dashed
          border-slate-300

          bg-slate-50

          px-6
          py-12

          text-center
        "
      >
        {/* Icon */}

        <div
          className="
            mb-5

            flex
            h-16
            w-16

            items-center
            justify-center

            rounded-full

            bg-orange-100

            text-2xl

            text-orange-600
          "
        >
          <FaBowlFood />
        </div>

        {/* Heading */}

        <h3
          className="
            text-xl
            font-bold

            text-slate-900
          "
        >
          No food packages found
        </h3>

        {/* Description */}

        <p
          className="
            mt-2

            max-w-md

            text-sm
            leading-relaxed

            text-slate-500
          "
        >
          We couldn't find any food packages matching your current search and
          filter preferences.
        </p>

        <p
          className="
            mt-1

            text-sm

            text-slate-500
          "
        >
          Try changing or resetting your filters.
        </p>
      </div>
    );
  }

  /* --------------------------------------------------------
     Food Package Grid
  -------------------------------------------------------- */

  return (
    <div
      className="
        grid

        grid-cols-1

        gap-6

        md:grid-cols-2

        xl:grid-cols-3
      "
    >
      {foods.map((food) => (
        <FoodCard key={food.id} food={food} />
      ))}
    </div>
  );
}
