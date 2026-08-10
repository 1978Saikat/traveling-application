/* ==========================================================
   FoodGrid.jsx

   Purpose:
   --------
   Displays the Food Package cards in a responsive grid.

   Receives:
   ---------
   foodPackages / food

   The actual card UI is handled by:
   FoodCard.jsx

========================================================== */

import FoodCard from "./FoodCard";

export default function FoodGrid({ foodPackages = [] }) {
  /* ======================================
      Empty State
  ======================================= */

  if (!foodPackages.length) {
    return (
      <div
        className="
          rounded-3xl

          border
          border-dashed
          border-slate-300

          bg-slate-50

          px-6
          py-16

          text-center
        "
      >
        <h3
          className="
            text-2xl
            font-bold

            text-slate-900
          "
        >
          No food packages found
        </h3>

        <p
          className="
            mx-auto
            mt-3

            max-w-lg

            text-slate-500
          "
        >
          We couldn't find any food experiences matching your current filters.
          Try changing your search or removing some filters.
        </p>
      </div>
    );
  }

  return (
    <div
      className="
        grid

        gap-7

        md:grid-cols-2

        xl:grid-cols-2
      "
    >
      {foodPackages.map((food) => (
        <FoodCard key={food.id} food={food} />
      ))}
    </div>
  );
}
