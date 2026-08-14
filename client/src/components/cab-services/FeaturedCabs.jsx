/* ==========================================================
   FeaturedCabs.jsx

   Purpose:
   --------
   Displays featured cab services.

   Displays:
   • Section Badge
   • Section Heading
   • Featured Cab Cards
   • View All CTA

   Data Source:
   ------------
   src/data/cab-services.js

   Future Backend:
   ---------------
   Featured cabs will come from MongoDB/API.

========================================================== */

import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa6";

import cabServices from "@/data/cab-services";

import CabCard from "./CabCard";

export default function FeaturedCabs() {
  /* ======================================
      Featured Cabs
  ======================================= */

  const featuredCabs = cabServices.filter((cab) => cab.featured === true);

  return (
    <section
      className="
        bg-slate-50

        py-10
      "
    >
      <div
        className="
          mx-auto

          max-w-7xl

          px-6
        "
      >
        {/* ======================================
            Section Header
        ======================================= */}

        <div className="text-center">
          <span
            className="
              inline-flex
              items-center

              rounded-full

              bg-sky-100

              px-5
              py-2

              text-sm
              font-semibold
              uppercase
              tracking-wider

              text-sky-700
            "
          >
            Recommended Rides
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
            Featured Cab Services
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
            Travel comfortably with our most popular and trusted cab services,
            selected for reliability, comfort, and great value.
          </p>
        </div>

        {/* ======================================
            Featured Cab Cards
        ======================================= */}

        {featuredCabs.length > 0 ? (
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
            {featuredCabs.map((cab) => (
              <CabCard key={cab.id} cab={cab} />
            ))}
          </div>
        ) : (
          <div
            className="
              mt-16

              rounded-3xl

              border
              border-dashed
              border-slate-300

              bg-white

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
              Featured rides coming soon
            </h3>

            <p
              className="
                mx-auto
                mt-3

                max-w-xl

                text-slate-600
              "
            >
              We're preparing a selection of our most recommended cab services
              for you.
            </p>
          </div>
        )}

        {/* ======================================
            View All CTA
        ======================================= */}

        {/* <div className="mt-16 text-center">
          <Link
            to="/cab-services"
            className="
              inline-flex
              items-center
              gap-3

              rounded-xl

              bg-sky-600

              px-8
              py-4

              font-semibold

              text-white

              transition
              duration-300

              hover:bg-sky-700
              hover:shadow-lg
            "
          >
            Explore All Cab Services
            <FaArrowRight />
          </Link>
        </div> */}
      </div>
    </section>
  );
}
