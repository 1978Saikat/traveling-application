/* ==========================================================
   FoodCTA.jsx

   Purpose:
   --------
   Call-to-action section for the Food Packages page.

   Displays:
   • Strong closing message
   • Supporting text
   • Browse packages CTA
   • Contact CTA
   • Trust points

========================================================== */

import { Link } from "react-router-dom";

import { FaArrowRight, FaBowlFood, FaCheck, FaUtensils } from "react-icons/fa6";

export default function FoodCTA() {
  return (
    <section
      className="
        relative

        overflow-hidden

        bg-gradient-to-br
        from-orange-700
        via-orange-600
        to-amber-500

        py-20

        lg:py-24
      "
    >
      {/* ======================================
          Decorative Background
      ======================================= */}

      <div
        className="
          absolute
          -right-32
          -top-32

          h-80
          w-80

          rounded-full

          bg-white/10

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

          bg-white/10

          blur-3xl
        "
        aria-hidden="true"
      />

      {/* ======================================
          Content
      ======================================= */}

      <div
        className="
          relative
          z-10

          mx-auto

          max-w-5xl

          px-6

          text-center

          text-white
        "
      >
        {/* Icon */}

        <div
          className="
            mx-auto

            flex
            h-16
            w-16

            items-center
            justify-center

            rounded-2xl

            bg-white/15

            text-3xl

            backdrop-blur
          "
          aria-hidden="true"
        >
          <FaUtensils />
        </div>

        {/* Badge */}

        <span
          className="
            mt-6

            inline-flex
            items-center
            gap-2

            rounded-full

            bg-white/10

            px-5
            py-2

            text-sm
            font-semibold

            backdrop-blur
          "
        >
          <FaBowlFood />
          Make Your Journey Delicious
        </span>

        {/* Heading */}

        <h2
          className="
            mt-6

            text-3xl
            font-black

            leading-tight

            sm:text-4xl

            lg:text-5xl
          "
        >
          Your Next Great Meal
          <span className="block text-amber-100">
            Could Be Part of Your Journey
          </span>
        </h2>

        {/* Description */}

        <p
          className="
            mx-auto
            mt-6

            max-w-3xl

            text-lg
            leading-8

            text-orange-50

            lg:text-xl
          "
        >
          From traditional local recipes to unforgettable dining experiences,
          discover food that helps you experience every destination in a more
          meaningful way.
        </p>

        {/* ======================================
            CTA Buttons
        ======================================= */}

        <div
          className="
            mt-9

            flex
            flex-col

            items-center
            justify-center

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

              px-8
              py-4

              font-bold

              text-orange-700

              shadow-lg

              transition
              duration-300

              hover:-translate-y-1
              hover:shadow-2xl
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
              border-white/50

              px-8
              py-4

              font-semibold

              text-white

              transition
              duration-300

              hover:bg-white
              hover:text-orange-700
            "
          >
            Contact Us
          </Link>
        </div>

        {/* ======================================
            Trust Points
        ======================================= */}

        <div
          className="
            mt-10

            flex
            flex-wrap

            items-center
            justify-center

            gap-x-8
            gap-y-4

            text-sm

            text-orange-50
          "
        >
          <span
            className="
              inline-flex
              items-center
              gap-2
            "
          >
            <FaCheck />
            Authentic Experiences
          </span>

          <span
            className="
              inline-flex
              items-center
              gap-2
            "
          >
            <FaCheck />
            Easy Booking
          </span>

          <span
            className="
              inline-flex
              items-center
              gap-2
            "
          >
            <FaCheck />
            Verified Packages
          </span>
        </div>
      </div>
    </section>
  );
}
