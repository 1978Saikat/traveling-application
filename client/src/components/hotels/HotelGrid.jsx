/* ==========================================================
   HotelGrid.jsx

   Purpose:
   --------
   Displays a responsive grid of hotel cards.

   Displays:
   • Hotel Cards
   • Empty State (if no hotels found)

   Future Backend:
   ---------------
   Receives hotels array from API or MongoDB.

========================================================== */

import HotelCard from "./HotelCard";

export default function HotelGrid({ hotels = [] }) {
  /* ======================================
      Empty State
  ======================================= */

  if (!hotels.length) {
    return (
      <section className="py-16">
        <div
          className="
            rounded-3xl

            border
            border-dashed
            border-slate-300

            bg-slate-50

            p-16

            text-center
          "
        >
          <h2
            className="
              text-2xl
              font-bold

              text-slate-800
            "
          >
            No Hotels Found
          </h2>

          <p
            className="
              mt-4

              text-slate-500
            "
          >
            Try changing your search or filters.
          </p>
        </div>
      </section>
    );
  }

  /* ======================================
      Hotel Grid
  ======================================= */

  return (
    <section id="hotel-list" className="py-12">
      <div
        className="
          grid
          gap-8

          md:grid-cols-2

          xl:grid-cols-2
        "
      >
        {hotels.map((hotel) => (
          <HotelCard key={hotel.id} hotel={hotel} />
        ))}
      </div>
    </section>
  );
}
