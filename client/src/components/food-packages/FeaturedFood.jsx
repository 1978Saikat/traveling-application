/* ==========================================================
   FeaturedFood.jsx

   Purpose:
   --------
   Displays featured Food Packages.

   Responsibilities:
   • Receive food packages from parent
   • Select featured packages
   • Display featured packages using FoodCard

   Parent:
   --------
   FoodPackages.jsx

   Important:
   ----------
   This component does NOT:
   • filter normal search results
   • sort packages
   • paginate packages
   • handle booking
   • handle date/time
========================================================== */

import { FaArrowRight, FaBowlFood, FaStar } from "react-icons/fa6";

import FoodCard from "./FoodCard";

/* ==========================================================
   FeaturedFood Component
========================================================== */

export default function FeaturedFood({ foodPackages = [] }) {
  /* --------------------------------------------------------
     Select Featured Packages
  -------------------------------------------------------- */

  const featuredPackages = foodPackages.filter(
    (food) => food?.featured === true,
  );

  /* --------------------------------------------------------
     Empty State
  -------------------------------------------------------- */

  if (featuredPackages.length === 0) {
    return null;
  }

  /* --------------------------------------------------------
     Limit Featured Section
  -------------------------------------------------------- */

  /*
   * We don't want the Featured section to become too long.
   *
   * The main Food Packages section already provides the
   * complete list with filtering, sorting and pagination.
   */

  const visiblePackages = featuredPackages.slice(0, 3);

  /* ========================================================
     Render
  ======================================================== */

  return (
    <section
      id="featured-food"
      className="
        bg-white

        py-16
      "
    >
      <div
        className="
          mx-auto

          max-w-7xl

          px-6
        "
      >
        {/* ==================================================
            Section Header
        ================================================== */}

        <div
          className="
            mb-8

            flex
            flex-col
            gap-4

            md:flex-row
            md:items-end
            md:justify-between
          "
        >
          {/* ----------------------------------------------
              Heading
          ----------------------------------------------- */}

          <div >
            <span
              className="
                inline-flex
                items-center
                gap-2

                rounded-full

                bg-orange-100

                px-4
                py-2

                text-sm
                font-semibold

                text-orange-700
              "
            >
              <FaStar />
              Handpicked Experiences
            </span>

            <h2
              className="
                mt-4

                text-3xl
                font-bold

                text-slate-900

                sm:text-4xl
              "
            >
              Featured Food Packages
            </h2>

            <p
              className="
                mt-3

                max-w-2xl

                text-slate-600
              "
            >
              Discover some of our most popular local food experiences,
              carefully selected for travelers.
            </p>
          </div>

          {/* ----------------------------------------------
              Featured Count
          ----------------------------------------------- */}

          <div
            className="
              inline-flex
              items-center
              gap-2

              text-sm
              font-semibold

              text-slate-500
            "
          >
            <FaBowlFood
              className="
                text-orange-600
              "
            />
            {featuredPackages.length} featured{" "}
            {featuredPackages.length === 1 ? "experience" : "experiences"}
          </div>
        </div>

        {/* ==================================================
            Featured Food Grid
        ================================================== */}

        <div
          className="
            grid

            grid-cols-1

            gap-6

            md:grid-cols-2

            xl:grid-cols-3
          "
        >
          {visiblePackages.map((food) => (
            <FoodCard key={food.id} food={food} />
          ))}
        </div>

        {/* ==================================================
            Section Footer
        ================================================== */}

        {featuredPackages.length > 3 && (
          <div
            className="
              mt-8

              flex
              justify-center
            "
          >
            <a
              href="#food-results"
              className="
                inline-flex
                items-center
                gap-2

                rounded-xl

                border
                border-orange-600

                px-5
                py-3

                text-sm
                font-bold

                text-orange-600

                transition

                hover:bg-orange-600
                hover:text-white

                focus:outline-none

                focus:ring-4
                focus:ring-orange-100
              "
            >
              Explore All Food Packages
              <FaArrowRight />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
