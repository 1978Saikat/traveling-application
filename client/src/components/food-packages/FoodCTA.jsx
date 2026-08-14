/* ==========================================================
   FoodCTA.jsx

   Purpose:
   --------
   Provides a final call-to-action for the Food Packages
   section.

   Responsibilities:
   • Explain the value of adding food to a trip
   • Direct users back to the Food Packages section
   • Provide a secondary link to the main accommodation
     booking flow

   Important:
   ----------
   Food is an add-on service.

   This component does NOT:
   • handle food booking
   • handle dates
   • handle times
   • handle availability
   • manage package state
========================================================== */

import { FaArrowRight, FaBowlFood, FaCheck } from "react-icons/fa6";

/* ==========================================================
   FoodCTA Component
========================================================== */

export default function FoodCTA() {
  return (
    <section
      id="food-cta"
      className="
        overflow-hidden

        bg-slate-900

        py-16

        sm:py-20
      "
    >
      <div
        className="
          mx-auto

          max-w-7xl

          px-6
        "
      >
        <div
          className="
            relative

            overflow-hidden

            rounded-3xl

            bg-orange-600

            px-6
            py-10

            shadow-xl

            sm:px-10
            sm:py-12

            lg:px-14
            lg:py-14
          "
        >
          {/* ==================================================
              Decorative Background
          ================================================== */}

          <div
            aria-hidden="true"
            className="
              absolute
              -right-20
              -top-20

              h-56
              w-56

              rounded-full

              bg-white/10
            "
          />

          <div
            aria-hidden="true"
            className="
              absolute
              -bottom-24
              -left-16

              h-64
              w-64

              rounded-full

              bg-white/10
            "
          />

          {/* ==================================================
              Content
          ================================================== */}

          <div
            className="
              relative
              z-10

              grid

              gap-10

              lg:grid-cols-[1fr_auto]

              lg:items-center
            "
          >
            {/* =================================================
                Main Content
            ================================================= */}

            <div>
              {/* ----------------------------------------------
                  Icon
              ----------------------------------------------- */}

              <div
                className="
                  mb-5

                  flex
                  h-14
                  w-14

                  items-center
                  justify-center

                  rounded-2xl

                  bg-white/15

                  text-2xl

                  text-white
                "
              >
                <FaBowlFood />
              </div>

              {/* ----------------------------------------------
                  Eyebrow
              ----------------------------------------------- */}

              <p
                className="
                  text-sm
                  font-bold
                  uppercase
                  tracking-wider

                  text-orange-100
                "
              >
                Complete Your Trip
              </p>

              {/* ----------------------------------------------
                  Heading
              ----------------------------------------------- */}

              <h2
                className="
                  mt-2

                  max-w-2xl

                  text-3xl
                  font-extrabold
                  leading-tight

                  text-white

                  sm:text-4xl
                "
              >
                Add a Taste of the Destination to Your Stay
              </h2>

              {/* ----------------------------------------------
                  Description
              ----------------------------------------------- */}

              <p
                className="
                  mt-4

                  max-w-2xl

                  text-base
                  leading-relaxed

                  text-orange-50

                  sm:text-lg
                "
              >
                Make your trip more memorable with authentic local food
                experiences and convenient meal packages available as an add-on
                to your accommodation.
              </p>

              {/* =================================================
                  Benefits
              ================================================= */}

              <div
                className="
                  mt-7

                  grid

                  gap-3

                  sm:grid-cols-2
                "
              >
                {/* Benefit 1 */}

                <div
                  className="
                    flex
                    items-center
                    gap-3

                    text-sm
                    font-medium

                    text-white
                  "
                >
                  <span
                    className="
                      flex
                      h-6
                      w-6

                      shrink-0

                      items-center
                      justify-center

                      rounded-full

                      bg-white/15
                    "
                  >
                    <FaCheck
                      className="
                        text-xs
                      "
                    />
                  </span>
                  Authentic local cuisines
                </div>

                {/* Benefit 2 */}

                <div
                  className="
                    flex
                    items-center
                    gap-3

                    text-sm
                    font-medium

                    text-white
                  "
                >
                  <span
                    className="
                      flex
                      h-6
                      w-6

                      shrink-0

                      items-center
                      justify-center

                      rounded-full

                      bg-white/15
                    "
                  >
                    <FaCheck
                      className="
                        text-xs
                      "
                    />
                  </span>
                  Flexible meal options
                </div>

                {/* Benefit 3 */}

                <div
                  className="
                    flex
                    items-center
                    gap-3

                    text-sm
                    font-medium

                    text-white
                  "
                >
                  <span
                    className="
                      flex
                      h-6
                      w-6

                      shrink-0

                      items-center
                      justify-center

                      rounded-full

                      bg-white/15
                    "
                  >
                    <FaCheck
                      className="
                        text-xs
                      "
                    />
                  </span>
                  Vegetarian-friendly choices
                </div>

                {/* Benefit 4 */}

                <div
                  className="
                    flex
                    items-center
                    gap-3

                    text-sm
                    font-medium

                    text-white
                  "
                >
                  <span
                    className="
                      flex
                      h-6
                      w-6

                      shrink-0

                      items-center
                      justify-center

                      rounded-full

                      bg-white/15
                    "
                  >
                    <FaCheck
                      className="
                        text-xs
                      "
                    />
                  </span>
                  Easy add-on experience
                </div>
              </div>
            </div>

            {/* =================================================
                Actions
            ================================================= */}

            <div
              className="
                flex
                flex-col

                gap-3

                lg:min-w-56
              "
            >
              {/* ----------------------------------------------
                  Explore Food
              ----------------------------------------------- */}

              <a
                href="#food-results"
                className="
                  inline-flex

                  items-center
                  justify-center
                  gap-2

                  rounded-xl

                  bg-white

                  px-6
                  py-3.5

                  text-sm
                  font-bold

                  text-orange-600

                  shadow-sm

                  transition

                  hover:bg-orange-50

                  focus:outline-none

                  focus:ring-4
                  focus:ring-white/30
                "
              >
                Explore Food Packages
                <FaArrowRight
                  className="
                    transition-transform
                    duration-300

                    hover:translate-x-1
                  "
                />
              </a>

              {/* ----------------------------------------------
                  Accommodation
              ----------------------------------------------- */}

              <a
                href="/hotels"
                className="
                  inline-flex

                  items-center
                  justify-center

                  rounded-xl

                  border
                  border-white/40

                  px-6
                  py-3.5

                  text-sm
                  font-bold

                  text-white

                  transition

                  hover:bg-white/10

                  focus:outline-none

                  focus:ring-4
                  focus:ring-white/30
                "
              >
                Find Your Stay
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
