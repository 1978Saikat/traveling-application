/* ==========================================================
   CabGrid.jsx

   Purpose:
   --------
   Displays all cab services in a responsive grid.

   Displays:
   • Cab Cards
   • Empty State

   Future Backend:
   ---------------
   Data will come from MongoDB/API.

========================================================== */

import { FaTaxi } from "react-icons/fa6";

import CabCard from "./CabCard";

export default function CabGrid({ cabs = [] }) {
  /* ======================================
      Empty State
  ======================================= */

  if (!cabs.length) {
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
        <FaTaxi
          className="
            text-6xl

            text-sky-600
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
          No Cab Services Found
        </h2>

        <p
          className="
            mt-4

            max-w-2xl

            leading-7

            text-slate-600
          "
        >
          We couldn't find any cab services matching your search criteria or
          selected filters. Try changing your pickup location, trip type, or
          other filters to see more options.
        </p>
      </div>
    );
  }

  /* ======================================
      Grid
  ======================================= */

  return (
    <section id="cab-list">
      <div
        className="
          grid

          grid-cols-1

          gap-8

          md:grid-cols-2

          xl:grid-cols-3
        "
      >
        {cabs.map((cab) => (
          <CabCard key={cab.id} cab={cab} />
        ))}
      </div>
    </section>
  );
}
