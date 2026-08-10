/* ==========================================================
   FoodHero.jsx

   Purpose:
   --------
   Hero section for the Food Packages page.

   Displays:
   • Food travel heading
   • Supporting description
   • Primary CTA
   • Secondary CTA
   • Trust highlights

========================================================== */

import { Link } from "react-router-dom";

import { FaArrowRight, FaBowlFood, FaCheck, FaUtensils } from "react-icons/fa6";

export default function FoodHero() {
  return (
    <section
      className="
        relative
        overflow-hidden

        bg-gradient-to-br
        from-orange-950
        via-orange-800
        to-amber-700

        py-24

        lg:py-32
      "
    >
      {/* Decorative background */}

      <div
        className="
          absolute
          -right-32
          -top-32

          h-80
          w-80

          rounded-full

          bg-orange-400/20

          blur-3xl
        "
        aria-hidden="true"
      />

      <div
        className="
          absolute
          -bottom-40
          -left-32

          h-96
          w-96

          rounded-full

          bg-amber-300/10

          blur-3xl
        "
        aria-hidden="true"
      />

      <div
        className="
          relative
          z-10

          mx-auto

          max-w-7xl

          px-6
        "
      >
        <div
          className="
            grid

            items-center

            gap-12

            lg:grid-cols-2
          "
        >
          {/* ======================================
              Content
          ======================================= */}

          <div className="text-white">
            {/* Badge */}

            <span
              className="
                inline-flex
                items-center
                gap-2

                rounded-full

                bg-white/10

                px-5
                py-2

                text-sm
                font-semibold
                uppercase
                tracking-widest

                backdrop-blur
              "
            >
              <FaBowlFood />
              Taste Your Journey
            </span>

            {/* Heading */}

            <h1
              className="
                mt-7

                text-4xl
                font-black

                leading-tight

                sm:text-5xl

                lg:text-6xl
              "
            >
              Discover
              <span className="block text-amber-300">Incredible Flavours</span>
              Along Your Journey
            </h1>

            {/* Description */}

            <p
              className="
                mt-7

                max-w-2xl

                text-lg
                leading-8

                text-orange-100

                lg:text-xl
              "
            >
              Explore authentic local cuisines, traditional dining experiences,
              and delicious food packages designed to make every destination
              more memorable.
            </p>

            {/* CTA */}

            <div
              className="
                mt-10

                flex
                flex-col

                gap-4

                sm:flex-row
              "
            >
              <Link
                to="/food-packages#food-search"
                className="
                  inline-flex
                  items-center
                  justify-center
                  gap-3

                  rounded-xl

                  bg-white

                  px-7
                  py-4

                  font-bold

                  text-orange-800

                  transition
                  duration-300

                  hover:-translate-y-1
                  hover:shadow-xl
                "
              >
                Explore Food Packages
                <FaArrowRight />
              </Link>

              <Link
                to="/contact"
                className="
                  inline-flex
                  items-center
                  justify-center
                  gap-3

                  rounded-xl

                  border
                  border-white/40

                  px-7
                  py-4

                  font-semibold

                  text-white

                  transition
                  duration-300

                  hover:bg-white
                  hover:text-orange-800
                "
              >
                Talk To Us
              </Link>
            </div>

            {/* Trust Points */}

            <div
              className="
                mt-10

                flex
                flex-wrap

                gap-x-7
                gap-y-4

                text-sm

                text-orange-100
              "
            >
              <span className="inline-flex items-center gap-2">
                <FaCheck />
                Authentic Local Food
              </span>

              <span className="inline-flex items-center gap-2">
                <FaCheck />
                Verified Experiences
              </span>

              <span className="inline-flex items-center gap-2">
                <FaCheck />
                Easy Booking
              </span>
            </div>
          </div>

          {/* ======================================
              Visual Side
          ======================================= */}

          <div
            className="
              relative

              mx-auto

              w-full

              max-w-xl
            "
          >
            <div
              className="
                overflow-hidden

                rounded-[2rem]

                border
                border-white/20

                bg-white/10

                p-3

                shadow-2xl

                backdrop-blur
              "
            >
              <img
                src="https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?w=1200&auto=format&fit=crop&q=85"
                alt="Traditional Indian food served during a travel dining experience"
                className="
                  h-[420px]
                  w-full

                  rounded-[1.5rem]

                  object-cover

                  lg:h-[500px]
                "
              />
            </div>

            {/* Floating information card */}

            <div
              className="
                absolute

                bottom-8
                left-6

                rounded-2xl

                bg-white

                px-5
                py-4

                shadow-2xl

                sm:left-10
              "
            >
              <div className="flex items-center gap-3">
                <div
                  className="
                    flex
                    h-11
                    w-11

                    items-center
                    justify-center

                    rounded-xl

                    bg-orange-100

                    text-orange-700
                  "
                >
                  <FaUtensils />
                </div>

                <div>
                  <p className="text-sm text-slate-500">Local Experiences</p>

                  <p className="font-bold text-slate-900">
                    Taste. Explore. Remember.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
