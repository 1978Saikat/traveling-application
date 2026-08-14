/* ==========================================================
   FoodCard.jsx

   Purpose:
   --------
   Displays one Food Package.

   Displays:
   • Food image
   • Featured badge
   • Cuisine
   • Meal type
   • Package name
   • Destination
   • Rating
   • Duration
   • Guest capacity
   • Dietary options
   • Included meals
   • Price
   • Cancellation policy
   • Confirmation policy

   Parent:
   --------
   FoodGrid.jsx

   Important:
   ----------
   Food is an add-on service.

   This card does NOT handle:
   • Date
   • Time
   • Food availability
   • Food booking
========================================================== */

import {
  FaArrowRight,
  FaBowlFood,
  FaCheck,
  FaClock,
  FaLocationDot,
  FaStar,
  FaUsers,
} from "react-icons/fa6";

/* ==========================================================
   FoodCard Component
========================================================== */

export default function FoodCard({ food }) {
  /* --------------------------------------------------------
     Safety check
  -------------------------------------------------------- */

  if (!food) {
    return null;
  }

  /* --------------------------------------------------------
     Extract commonly used values
  -------------------------------------------------------- */

  const currentPrice = food.price?.current ?? 0;

  const originalPrice = food.price?.original ?? null;

  const rating = food.rating?.score ?? 0;

  const reviewCount = food.rating?.reviews ?? 0;

  const dietaryOptions = food.dietaryOptions ?? [];

  const includedMeals = food.includedMeals ?? [];

  const highlights = food.highlights ?? [];

  return (
    <article
      className="
        group

        flex
        h-full
        flex-col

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

      <div
        className="
          relative

          h-64

          overflow-hidden

          bg-slate-100
        "
      >
        <img
          src={food.image}
          alt={food.name}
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

        {/* --------------------------------------------------
            Featured Badge
        -------------------------------------------------- */}

        {food.featured && (
          <span
            className="
              absolute
              left-4
              top-4

              inline-flex
              items-center
              gap-1.5

              rounded-full

              bg-orange-600

              px-3
              py-1.5

              text-xs
              font-bold

              text-white

              shadow-md
            "
          >
            <FaStar />
            Featured
          </span>
        )}

        {/* --------------------------------------------------
            Rating Badge
        -------------------------------------------------- */}

        <div
          className="
            absolute
            bottom-4
            right-4

            inline-flex
            items-center
            gap-1

            rounded-full

            bg-white

            px-3
            py-1.5

            text-sm
            font-bold

            text-slate-900

            shadow-md
          "
        >
          <FaStar
            className="
              text-amber-500
            "
          />

          {rating.toFixed(1)}
        </div>
      </div>

      {/* ==================================================
          Content
      ================================================== */}

      <div
        className="
          flex
          flex-1
          flex-col

          p-5
        "
      >
        {/* --------------------------------------------------
            Cuisine + Meal Type
        -------------------------------------------------- */}

        <div
          className="
            mb-3

            flex
            flex-wrap
            items-center
            gap-2
          "
        >
          <span
            className="
              inline-flex
              items-center
              gap-1.5

              rounded-full

              bg-orange-50

              px-3
              py-1

              text-xs
              font-semibold

              text-orange-700
            "
          >
            <FaBowlFood />

            {food.cuisine}
          </span>

          <span
            className="
              rounded-full

              bg-slate-100

              px-3
              py-1

              text-xs
              font-semibold

              text-slate-600
            "
          >
            {food.mealType}
          </span>
        </div>

        {/* --------------------------------------------------
            Name
        -------------------------------------------------- */}

        <h3
          className="
            line-clamp-2

            text-xl
            font-bold

            leading-snug

            text-slate-900
          "
        >
          {food.name}
        </h3>

        {/* --------------------------------------------------
            Destination
        -------------------------------------------------- */}

        <div
          className="
            mt-3

            flex
            items-center
            gap-2

            text-sm

            text-slate-500
          "
        >
          <FaLocationDot
            className="
              shrink-0

              text-orange-600
            "
          />

          <span>{food.destination}</span>
        </div>

        {/* --------------------------------------------------
            Rating Reviews
        -------------------------------------------------- */}

        <div
          className="
            mt-3

            flex
            items-center
            gap-2

            text-sm
          "
        >
          <div
            className="
              flex
              items-center
              gap-1

              font-semibold

              text-slate-800
            "
          >
            <FaStar
              className="
                text-amber-500
              "
            />

            {rating.toFixed(1)}
          </div>

          <span
            className="
              text-slate-400
            "
          >
            •
          </span>

          <span
            className="
              text-slate-500
            "
          >
            {reviewCount.toLocaleString("en-IN")} reviews
          </span>
        </div>

        {/* --------------------------------------------------
            Quick Information
        -------------------------------------------------- */}

        <div
          className="
            mt-5

            grid
            grid-cols-2

            gap-3
          "
        >
          {/* Duration */}

          <div
            className="
              flex
              items-center
              gap-2

              rounded-xl

              bg-slate-50

              px-3
              py-2.5
            "
          >
            <FaClock
              className="
                shrink-0

                text-orange-600
              "
            />

            <div>
              <p
                className="
                  text-[11px]

                  text-slate-400
                "
              >
                Duration
              </p>

              <p
                className="
                  text-sm
                  font-semibold

                  text-slate-700
                "
              >
                {food.duration}
              </p>
            </div>
          </div>

          {/* Guests */}

          <div
            className="
              flex
              items-center
              gap-2

              rounded-xl

              bg-slate-50

              px-3
              py-2.5
            "
          >
            <FaUsers
              className="
                shrink-0

                text-orange-600
              "
            />

            <div>
              <p
                className="
                  text-[11px]

                  text-slate-400
                "
              >
                Guests
              </p>

              <p
                className="
                  text-sm
                  font-semibold

                  text-slate-700
                "
              >
                {formatGuestCapacity(food.guests)}
              </p>
            </div>
          </div>
        </div>

        {/* --------------------------------------------------
            Dietary Options
        -------------------------------------------------- */}

        {dietaryOptions.length > 0 && (
          <div
            className="
              mt-5
            "
          >
            <p
              className="
                mb-2

                text-xs
                font-bold
                uppercase
                tracking-wide

                text-slate-500
              "
            >
              Dietary Options
            </p>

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
                      gap-1

                      rounded-full

                      border
                      border-emerald-100

                      bg-emerald-50

                      px-2.5
                      py-1

                      text-xs
                      font-medium

                      text-emerald-700
                    "
                >
                  <FaCheck />

                  {option}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* --------------------------------------------------
            Included Meals
        -------------------------------------------------- */}

        {includedMeals.length > 0 && (
          <div
            className="
              mt-5
            "
          >
            <p
              className="
                mb-2

                text-xs
                font-bold
                uppercase
                tracking-wide

                text-slate-500
              "
            >
              Included
            </p>

            <p
              className="
                line-clamp-2

                text-sm

                text-slate-600
              "
            >
              {includedMeals.join(" • ")}
            </p>
          </div>
        )}

        {/* --------------------------------------------------
            Highlights
        -------------------------------------------------- */}

        {highlights.length > 0 && (
          <div
            className="
              mt-4
            "
          >
            <p
              className="
                line-clamp-2

                text-sm
                leading-relaxed

                text-slate-500
              "
            >
              {highlights.slice(0, 2).join(" • ")}
            </p>
          </div>
        )}

        {/* ==================================================
            Bottom Section
        ================================================== */}

        <div
          className="
            mt-auto

            pt-6
          "
        >
          <div
            className="
              mb-4

              flex
              items-end
              justify-between
              gap-4
            "
          >
            {/* Price */}

            <div>
              <p
                className="
                  text-xs

                  text-slate-400
                "
              >
                From
              </p>

              <div
                className="
                  flex
                  items-baseline
                  gap-2
                "
              >
                <span
                  className="
                    text-2xl
                    font-extrabold

                    text-slate-900
                  "
                >
                  ₹{currentPrice.toLocaleString("en-IN")}
                </span>

                {originalPrice && originalPrice > currentPrice && (
                  <span
                    className="
                        text-sm

                        text-slate-400

                        line-through
                      "
                  >
                    ₹{originalPrice.toLocaleString("en-IN")}
                  </span>
                )}
              </div>

              <p
                className="
                  mt-0.5

                  text-xs

                  text-slate-400
                "
              >
                per person
              </p>
            </div>

            {/* Policy */}

            <div
              className="
                text-right
              "
            >
              {food.freeCancellation && (
                <p
                  className="
                    text-xs
                    font-semibold

                    text-emerald-600
                  "
                >
                  Free cancellation
                </p>
              )}

              {food.instantConfirmation && (
                <p
                  className="
                    mt-1

                    text-xs
                    font-semibold

                    text-slate-500
                  "
                >
                  Instant confirmation
                </p>
              )}
            </div>
          </div>

          {/* ------------------------------------------------
              Details Button
          ------------------------------------------------- */}

          <button
            type="button"
            className="
              flex
              w-full

              items-center
              justify-center
              gap-2

              rounded-xl

              border
              border-orange-600

              px-4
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
            View Food Experience
            <FaArrowRight
              className="
                transition-transform
                duration-300

                group-hover:translate-x-1
              "
            />
          </button>
        </div>
      </div>
    </article>
  );
}

/* ==========================================================
   Helper: Guest Capacity
========================================================== */

function formatGuestCapacity(guests) {
  if (!guests) {
    return "Not specified";
  }

  const min = guests.min ?? 1;

  const max = guests.max ?? min;

  if (min === max) {
    return `${min} Guests`;
  }

  return `${min}-${max} Guests`;
}
