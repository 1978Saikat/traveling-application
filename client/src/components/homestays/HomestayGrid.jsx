/* ==========================================================
   HomestayGrid.jsx

   Purpose:
   --------
   Displays all homestay cards in a responsive grid.

   Displays:
   • Homestay Cards
   • Empty State

   Future Backend:
   ---------------
   Data will come from MongoDB/API.

========================================================== */

import { FaHouseCircleCheck } from "react-icons/fa6";

import HomestayCard from "./HomestayCard";

export default function HomestayGrid({ homestays = [] }) {
  /* ======================================
      Empty State
  ======================================= */

  if (!homestays.length) {
    return (
      <div
        className="
          flex
          flex-col
          items-center
          justify-center

          rounded-3xl

          border
          border-dashed
          border-slate-300

          bg-slate-50

          px-8
          py-20

          text-center
        "
      >
        <FaHouseCircleCheck
          className="
            text-6xl

            text-emerald-600
          "
        />

        <h2
          className="
            mt-6

            text-3xl
            font-bold

            text-slate-900
          "
        >
          No Homestays Found
        </h2>

        <p
          className="
            mt-4

            max-w-xl

            leading-7

            text-slate-600
          "
        >
          We couldn't find any homestays matching your search or selected
          filters. Try changing your destination, dates, or filters to discover
          more stays.
        </p>
      </div>
    );
  }

  /* ======================================
      Grid
  ======================================= */

  return (
    <section id="homestay-list">
      <div
        className="
          grid

          grid-cols-1

          gap-8

          md:grid-cols-2

          xl:grid-cols-2
        "
      >
        {homestays.map((homestay) => (
          <HomestayCard key={homestay.id} homestay={homestay} />
        ))}
      </div>
    </section>
  );
}
