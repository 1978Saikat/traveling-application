/* ==========================================================
   FoodCard.jsx

   Purpose:
   --------
   Displays a single food package.

   Displays:
   • Food image
   • Featured badge
   • Cuisine
   • Package name
   • Destination
   • Rating
   • Duration
   • Guest capacity
   • Meal type
   • Dietary options
   • Included meals
   • Cancellation status
   • Pricing
   • View Details button

   SEO:
   ----
   Uses the package slug for the detail-page URL.

========================================================== */

import { Link } from "react-router-dom";

import {
  FaArrowRight,
  FaBowlFood,
  FaCalendarCheck,
  FaClock,
  FaLeaf,
  FaLocationDot,
  FaStar,
  FaUsers,
} from "react-icons/fa6";

export default function FoodCard({ food }) {
  if (!food) {
    return null;
  }

  const {
    slug,
    name,
    destination,
    image,
    cuisine,
    mealType,
    price,
    rating,
    duration,
    guests,
    dietaryOptions = [],
    includedMeals = [],
    highlights = [],
    featured,
    freeCancellation,
    instantConfirmation,
  } = food;

  return (
    <article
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
      {/* ==================================================
          Image
      ================================================== */}

      <div className="relative h-64 overflow-hidden">
        <img
          src={image}
          alt={`${name} food experience in ${destination}`}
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

        {/* Featured */}

        {featured && (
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
        )}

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
          {cuisine}
        </span>

        {/* Meal Type */}

        <span
          className="
            absolute
            bottom-5
            left-5

            inline-flex
            items-center
            gap-2

            rounded-full

            bg-slate-950/80

            px-4
            py-2

            text-sm
            font-medium

            text-white

            backdrop-blur
          "
        >
          <FaBowlFood />

          {mealType}
        </span>
      </div>

      {/* ==================================================
          Content
      ================================================== */}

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
          <div
            className="
              inline-flex
              items-center
              gap-2

              rounded-lg

              bg-emerald-50

              px-3
              py-2
            "
          >
            <FaStar className="text-yellow-500" />

            <span
              className="
                font-bold

                text-slate-900
              "
            >
              {rating?.score ?? "N/A"}
            </span>

            <span
              className="
                text-sm

                text-slate-500
              "
            >
              ({rating?.reviews ?? 0})
            </span>
          </div>

          {/* Duration */}

          <div
            className="
              flex
              items-center
              gap-2

              text-sm

              text-slate-600
            "
          >
            <FaClock className="text-orange-600" />

            {duration}
          </div>
        </div>

        {/* Name */}

        <h3
          className="
            mt-5

            text-2xl
            font-bold

            leading-tight

            text-slate-900
          "
        >
          {name}
        </h3>

        {/* Destination */}

        <div
          className="
            mt-3

            flex
            items-center
            gap-2

            text-slate-600
          "
        >
          <FaLocationDot className="text-orange-600" />

          <span>{destination}</span>
        </div>

        {/* Guest Capacity */}

        <div
          className="
            mt-4

            flex
            items-center
            gap-2

            text-sm

            text-slate-600
          "
        >
          <FaUsers className="text-orange-600" />
          {guests?.min} to {guests?.max} guests
        </div>

        {/* ==================================================
            Highlights
        ================================================== */}

        {highlights.length > 0 && (
          <div className="mt-5">
            <p
              className="
                mb-2

                text-sm
                font-semibold

                text-slate-800
              "
            >
              Experience Highlights
            </p>

            <ul className="space-y-2">
              {highlights.slice(0, 3).map((highlight) => (
                <li
                  key={highlight}
                  className="
                      flex
                      items-start
                      gap-2

                      text-sm

                      text-slate-600
                    "
                >
                  <span
                    className="
                        mt-1

                        h-1.5
                        w-1.5

                        shrink-0

                        rounded-full

                        bg-orange-500
                      "
                  />

                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* ==================================================
            Dietary Options
        ================================================== */}

        {dietaryOptions.length > 0 && (
          <div className="mt-5">
            <div
              className="
                flex
                flex-wrap

                gap-2
              "
            >
              {dietaryOptions.slice(0, 3).map((option) => (
                <span
                  key={option}
                  className="
                      inline-flex
                      items-center
                      gap-1.5

                      rounded-full

                      bg-green-50

                      px-3
                      py-1.5

                      text-xs
                      font-medium

                      text-green-700
                    "
                >
                  <FaLeaf />

                  {option}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* ==================================================
            Included Meals
        ================================================== */}

        {includedMeals.length > 0 && (
          <div className="mt-5">
            <p
              className="
                mb-2

                text-sm
                font-semibold

                text-slate-800
              "
            >
              Included
            </p>

            <div
              className="
                flex
                flex-wrap

                gap-2
              "
            >
              {includedMeals.slice(0, 4).map((meal) => (
                <span
                  key={meal}
                  className="
                      rounded-full

                      bg-orange-50

                      px-3
                      py-1.5

                      text-xs
                      font-medium

                      text-orange-700
                    "
                >
                  {meal}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* ==================================================
            Policies
        ================================================== */}

        <div
          className="
            mt-6

            flex
            flex-wrap

            gap-x-5
            gap-y-2

            text-sm
          "
        >
          {freeCancellation && (
            <span
              className="
                inline-flex
                items-center
                gap-2

                text-emerald-700
              "
            >
              <FaCalendarCheck />
              Free cancellation
            </span>
          )}

          {instantConfirmation && (
            <span
              className="
                inline-flex
                items-center
                gap-2

                text-emerald-700
              "
            >
              <FaCalendarCheck />
              Instant confirmation
            </span>
          )}
        </div>

        {/* ==================================================
            Footer
        ================================================== */}

        <div
          className="
            mt-7

            flex
            flex-col

            gap-5

            border-t
            border-slate-200

            pt-6

            sm:flex-row
            sm:items-end
            sm:justify-between
          "
        >
          {/* Price */}

          <div>
            <p
              className="
                text-sm

                text-slate-500
              "
            >
              Starting from
            </p>

            <div
              className="
                mt-1

                flex
                items-center
                gap-3
              "
            >
              <span
                className="
                  text-2xl
                  font-bold

                  text-slate-900
                "
              >
                ₹{price?.current?.toLocaleString()}
              </span>

              {price?.original && (
                <span
                  className="
                    text-sm

                    text-slate-400

                    line-through
                  "
                >
                  ₹{price.original.toLocaleString()}
                </span>
              )}
            </div>

            <p
              className="
                mt-1

                text-xs

                text-slate-500
              "
            >
              {price?.unit}
            </p>
          </div>

          {/* Details */}

          <Link
            to={`/food-packages/${slug}`}
            className="
              inline-flex
              items-center
              justify-center
              gap-2

              rounded-xl

              bg-orange-600

              px-6
              py-3

              font-semibold

              text-white

              transition
              duration-300

              hover:bg-orange-700
              hover:shadow-lg
            "
          >
            View Details
            <FaArrowRight />
          </Link>
        </div>
      </div>
    </article>
  );
}
