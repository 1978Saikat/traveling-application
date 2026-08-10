/* ==========================================================
   FeaturedFood.jsx

   Purpose:
   --------
   Displays selected / featured food experiences.

   Data:
   -----
   Receives food packages through the `foodPackages` prop.

   Only packages with:
   featured: true

   should be displayed.

========================================================== */

import { Link } from "react-router-dom";

import {
  FaArrowRight,
  FaBowlFood,
  FaLocationDot,
  FaStar,
} from "react-icons/fa6";

export default function FeaturedFood({ foodPackages = [] }) {
  /* ======================================
      Get Featured Packages
  ======================================= */

  const featuredPackages = foodPackages.filter((food) => food.featured);

  /* ======================================
      Don't render section if empty
  ======================================= */

  if (!featuredPackages.length) {
    return null;
  }

  return (
    <section
      className="
        bg-orange-50

        py-20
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

        <div
          className="
            flex
            flex-col

            gap-5

            md:flex-row
            md:items-end
            md:justify-between
          "
        >
          <div>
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
              <FaBowlFood />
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
              Featured Food Experiences
            </h2>

            <p
              className="
                mt-4

                max-w-2xl

                text-lg
                leading-8

                text-slate-600
              "
            >
              Discover some of our most-loved culinary experiences, carefully
              selected to help you taste the best of every destination.
            </p>
          </div>

          <Link
            to="/food-packages"
            className="
              inline-flex
              shrink-0
              items-center
              gap-2

              font-semibold

              text-orange-700

              transition

              hover:text-orange-800
            "
          >
            View All Food Packages
            <FaArrowRight />
          </Link>
        </div>

        {/* ======================================
            Featured Grid
        ======================================= */}

        <div
          className="
            mt-12

            grid

            gap-7

            md:grid-cols-2

            lg:grid-cols-3
          "
        >
          {featuredPackages.slice(0, 3).map((food) => (
            <article
              key={food.id}
              className="
                  group

                  overflow-hidden

                  rounded-3xl

                  border
                  border-slate-200

                  bg-white

                  shadow-sm

                  transition-all
                  duration-300

                  hover:-translate-y-1
                  hover:shadow-xl
                "
            >
              {/* ==================================
                    Image
                =================================== */}

              <div
                className="
                    relative

                    h-64

                    overflow-hidden
                  "
              >
                <img
                  src={food.image}
                  alt={`${food.name} in ${food.destination}`}
                  loading="lazy"
                  className="
                      h-full
                      w-full

                      object-cover

                      transition-transform
                      duration-500

                      group-hover:scale-105
                    "
                />

                {/* Featured Badge */}

                <span
                  className="
                      absolute
                      left-5
                      top-5

                      rounded-full

                      bg-orange-600

                      px-4
                      py-2

                      text-xs
                      font-bold
                      uppercase
                      tracking-wide

                      text-white

                      shadow-lg
                    "
                >
                  Featured
                </span>

                {/* Cuisine */}

                <span
                  className="
                      absolute
                      right-5
                      top-5

                      rounded-full

                      bg-white/95

                      px-4
                      py-2

                      text-sm
                      font-semibold

                      text-slate-900

                      shadow-sm
                    "
                >
                  {food.cuisine}
                </span>
              </div>

              {/* ==================================
                    Content
                =================================== */}

              <div className="p-6">
                {/* Rating */}

                <div
                  className="
                      flex
                      items-center
                      justify-between

                      gap-4
                    "
                >
                  <span
                    className="
                        inline-flex
                        items-center
                        gap-2

                        rounded-lg

                        bg-emerald-50

                        px-3
                        py-2

                        text-sm
                        font-semibold

                        text-slate-800
                      "
                  >
                    <FaStar className="text-yellow-500" />

                    {food.rating?.score}

                    <span
                      className="
                          font-normal

                          text-slate-500
                        "
                    >
                      ({food.rating?.reviews})
                    </span>
                  </span>

                  <span
                    className="
                        text-sm
                        font-medium

                        text-orange-700
                      "
                  >
                    {food.mealType}
                  </span>
                </div>

                {/* Name */}

                <h3
                  className="
                      mt-5

                      text-xl
                      font-bold

                      leading-tight

                      text-slate-900
                    "
                >
                  {food.name}
                </h3>

                {/* Destination */}

                <div
                  className="
                      mt-3

                      flex
                      items-center
                      gap-2

                      text-sm

                      text-slate-600
                    "
                >
                  <FaLocationDot
                    className="
                        text-orange-600
                      "
                  />

                  {food.destination}
                </div>

                {/* Description */}

                <p
                  className="
                      mt-4

                      line-clamp-2

                      text-sm
                      leading-6

                      text-slate-600
                    "
                >
                  {food.description}
                </p>

                {/* ==================================
                      Footer
                  =================================== */}

                <div
                  className="
                      mt-6

                      flex
                      items-end
                      justify-between

                      gap-4

                      border-t
                      border-slate-200

                      pt-5
                    "
                >
                  {/* Price */}

                  <div>
                    <p
                      className="
                          text-xs

                          text-slate-500
                        "
                    >
                      Starting from
                    </p>

                    <div
                      className="
                          mt-1

                          text-xl
                          font-bold

                          text-slate-900
                        "
                    >
                      ₹{food.price?.current?.toLocaleString()}
                    </div>

                    <p
                      className="
                          text-xs

                          text-slate-500
                        "
                    >
                      {food.price?.unit}
                    </p>
                  </div>

                  {/* Details */}

                  <Link
                    to={`/food-packages/${food.slug}`}
                    className="
                        inline-flex
                        items-center
                        gap-2

                        rounded-xl

                        bg-orange-600

                        px-5
                        py-3

                        text-sm
                        font-semibold

                        text-white

                        transition

                        hover:bg-orange-700
                      "
                  >
                    Explore
                    <FaArrowRight />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
