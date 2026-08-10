/* ==========================================================
   FeaturedHomestays.jsx

   Purpose:
   --------
   Displays featured homestays.

   Displays:
   • Section Heading
   • Featured Homestay Cards
   • View All Button

   Data Source:
   ------------
   src/data/homestays.js

   Future Backend:
   ---------------
   Featured homestays will come from MongoDB/API.

========================================================== */

import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa6";

import homestays from "@/data/homestays";
import HomestayCard from "./HomestayCard";

export default function FeaturedHomestays() {
  const featuredHomestays = homestays.filter((homestay) => homestay.featured);

  return (
    <section className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-6">
        {/* ======================================
            Section Header
        ======================================= */}

        <div className="text-center">
          <span
            className="
              inline-flex
              items-center

              rounded-full

              bg-emerald-100

              px-5
              py-2

              text-sm
              font-semibold
              uppercase
              tracking-wider

              text-emerald-700
            "
          >
            Handpicked Collection
          </span>

          <h2
            className="
              mt-6

              text-4xl
              font-bold

              text-slate-900

              lg:text-5xl
            "
          >
            Featured Homestays
          </h2>

          <p
            className="
              mx-auto
              mt-6

              max-w-3xl

              text-lg
              leading-8

              text-slate-600
            "
          >
            Carefully selected homes offering authentic hospitality,
            breathtaking surroundings, and unforgettable local experiences.
          </p>
        </div>

        {/* ======================================
            Featured Cards
        ======================================= */}

        <div
          className="
            mt-16

            grid

            grid-cols-1

            gap-8

            md:grid-cols-2

            xl:grid-cols-3
          "
        >
          {featuredHomestays.map((homestay) => (
            <HomestayCard key={homestay.id} homestay={homestay} />
          ))}
        </div>

        {/* ======================================
            CTA
        ======================================= */}

        <div className="mt-16 text-center">
          <Link
            to="/homestays"
            className="
              inline-flex
              items-center
              gap-3

              rounded-xl

              bg-emerald-600

              px-8
              py-4

              font-semibold

              text-white

              transition
              duration-300

              hover:bg-emerald-700
              hover:shadow-lg
            "
          >
            Explore All Homestays
            <FaArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
}
