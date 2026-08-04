/* ==========================================================
   FeaturedHotels.jsx

   Purpose:
   --------
   Displays featured hotels.

   Displays:
   • Section Heading
   • Featured Hotel Cards

   Future Backend:
   ---------------
   Featured hotels can be fetched from
   the backend without changing this component.

========================================================== */

import HotelCard from "./HotelCard";

export default function FeaturedHotels({ hotels = [] }) {
  /* ======================================
      Featured Hotels
  ======================================= */

  const featuredHotels = hotels.filter((hotel) => hotel.featured);

  if (!featuredHotels.length) {
    return null;
  }

  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-6">
        {/* ======================================
            Section Heading
        ======================================= */}

        <div className="mx-auto max-w-3xl text-center">
          <span
            className="
              inline-block

              rounded-full

              bg-sky-100

              px-4
              py-2

              text-sm
              font-semibold
              uppercase
              tracking-wider

              text-sky-700
            "
          >
            Featured Collection
          </span>

          <h2
            className="
              mt-6

              text-4xl
              font-bold

              text-slate-900
            "
          >
            Handpicked Hotels
          </h2>

          <p
            className="
              mt-6

              text-lg
              leading-8

              text-slate-600
            "
          >
            Stay at our most recommended hotels, selected for exceptional
            service, premium amenities, and unforgettable experiences.
          </p>
        </div>

        {/* ======================================
            Featured Hotels Grid
        ======================================= */}

        <div
          className="
            mt-16

            grid
            gap-8

            md:grid-cols-2

            xl:grid-cols-3
          "
        >
          {featuredHotels.map((hotel) => (
            <HotelCard key={hotel.id} hotel={hotel} />
          ))}
        </div>
      </div>
    </section>
  );
}
