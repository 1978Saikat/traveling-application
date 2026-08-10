/* ==========================================================
   HomestaysCTA.jsx

   Purpose:
   --------
   Call-to-action section for the Homestays page.

   Displays:
   • Heading
   • Description
   • Primary CTA
   • Secondary CTA

   Future Backend:
   ---------------
   CTA content can be managed from Admin Dashboard.

========================================================== */

import { Link } from "react-router-dom";

import { FaArrowRight, FaHouse } from "react-icons/fa6";

export default function HomestaysCTA() {
  return (
    <section
      className="
        bg-gradient-to-r

        from-emerald-700
        via-emerald-600
        to-teal-600

        py-24
      "
    >
      <div className="mx-auto max-w-6xl px-6">
        <div
          className="
            text-center

            text-white
          "
        >
          {/* Small Badge */}

          <span
            className="
              inline-flex
              items-center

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
            Authentic Stays Await
          </span>

          {/* Heading */}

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
            Discover Your Perfect
            <br />
            Home Away From Home
          </h2>

          {/* Description */}

          <p
            className="
              mx-auto
              mt-8

              max-w-3xl

              text-lg
              leading-8

              text-emerald-100
            "
          >
            Stay with trusted local hosts, experience genuine hospitality, and
            create unforgettable memories in India's most beautiful
            destinations.
          </p>

          {/* CTA Buttons */}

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
            <Link
              to="/homestays"
              className="
                inline-flex
                items-center
                gap-3

                rounded-xl

                bg-white

                px-8
                py-4

                font-semibold

                text-emerald-700

                transition
                duration-300

                hover:scale-105
                hover:shadow-xl
              "
            >
              Explore Homestays
              <FaArrowRight />
            </Link>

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
                hover:text-emerald-700
              "
            >
              <FaHouse />
              Become a Host
            </Link>
          </div>

          {/* Bottom Note */}

          <p
            className="
              mt-10

              text-sm

              text-emerald-100
            "
          >
            ✔ Verified Hosts &nbsp; • &nbsp; ✔ Secure Booking &nbsp; • &nbsp; ✔
            Best Price Guarantee
          </p>
        </div>
      </div>
    </section>
  );
}
