/* ==========================================================
   CabCTA.jsx

   Purpose:
   --------
   Call-to-action section for the Cab Services page.

   Displays:
   • Section Badge
   • Heading
   • Description
   • Primary CTA
   • Secondary CTA
   • Trust Points

   Future Backend:
   ---------------
   CTA content can be managed from Admin Dashboard.

========================================================== */

import { Link } from "react-router-dom";

import { FaArrowRight, FaCar, FaCheck } from "react-icons/fa6";

export default function CabCTA() {
  return (
    <section
      className="
        bg-gradient-to-r
        from-sky-700
        via-sky-600
        to-cyan-600

        py-24
      "
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center text-white">
          {/* ======================================
              Badge
          ======================================= */}

          <span
            className="
              inline-flex
              items-center
              gap-2

              rounded-full

              bg-white/15

              px-5
              py-2

              text-sm
              font-semibold
              uppercase
              tracking-widest

              backdrop-blur
            "
          >
            <FaCar />
            Travel With Confidence
          </span>

          {/* ======================================
              Heading
          ======================================= */}

          <h2
            className="
              mx-auto
              mt-8

              max-w-4xl

              text-4xl
              font-black

              leading-tight

              lg:text-5xl
          "
          >
            Your Journey Starts
            <br />
            With The Right Ride
          </h2>

          {/* ======================================
              Description
          ======================================= */}

          <p
            className="
              mx-auto
              mt-8

              max-w-3xl

              text-lg
              leading-8

              text-sky-100
            "
          >
            From airport pickups to weekend getaways, find comfortable and
            reliable cab services for every journey.
          </p>

          {/* ======================================
              CTA Buttons
          ======================================= */}

          <div
            className="
              mt-12

              flex
              flex-col

              items-center
              justify-center

              gap-5

              sm:flex-row
            "
          >
            {/* Primary CTA */}

            <Link
              to="/cab-services#cab-search"
              className="
                inline-flex
                items-center
                gap-3

                rounded-xl

                bg-white

                px-8
                py-4

                font-semibold

                text-sky-700

                transition
                duration-300

                hover:scale-105
                hover:shadow-xl
              "
            >
              Find Your Ride
              <FaArrowRight />
            </Link>

            {/* Secondary CTA */}

            <Link
              to="/contact"
              className="
                inline-flex
                items-center
                gap-3

                rounded-xl

                border
                border-white/40

                px-8
                py-4

                font-semibold

                text-white

                transition
                duration-300

                hover:bg-white
                hover:text-sky-700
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
              mx-auto
              mt-12

              flex
              max-w-3xl

              flex-wrap

              items-center
              justify-center

              gap-x-8
              gap-y-4

              text-sm

              text-sky-100
            "
          >
            <span className="inline-flex items-center gap-2">
              <FaCheck />
              Verified Drivers
            </span>

            <span className="inline-flex items-center gap-2">
              <FaCheck />
              Transparent Pricing
            </span>

            <span className="inline-flex items-center gap-2">
              <FaCheck />
              Secure Booking
            </span>

            <span className="inline-flex items-center gap-2">
              <FaCheck />
              24×7 Support
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
