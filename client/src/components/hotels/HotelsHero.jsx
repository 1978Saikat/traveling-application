/* ==========================================================
   HotelsHero.jsx

   Purpose:
   --------
   Hero section for the Hotels page.

   Displays:
   • Background Image
   • Page Title
   • Subtitle
   • Statistics
   • CTA Buttons

   Future Backend:
   ---------------
   Hero content can be fetched from the backend without
   changing this component.

========================================================== */

import { Link } from "react-router-dom";

import { FaArrowRight, FaHotel, FaStar, FaLocationDot } from "react-icons/fa6";

import heroImage from "@/assets/images/hotels/hotels-hero.jpg";

export default function HotelsHero() {
  return (
    <section
      className="
        relative

        overflow-hidden

        pt-28
        pb-24
      "
    >
      {/* ======================================
          Background Image
      ======================================= */}

      <div
        className="
          absolute
          inset-0
        "
      >
        <img
          src={heroImage}
          alt="Luxury Hotels"
          className="
            h-full
            w-full

            object-cover
          "
        />

        {/* Overlay */}

        <div
          className="
            absolute
            inset-0

            bg-slate-900/70
          "
        />
      </div>

      {/* ======================================
          Content
      ======================================= */}

      <div
        className="
          relative
          z-10

          mx-auto
          max-w-7xl

          px-6
        "
      >
        <div className="max-w-3xl">
          {/* Badge */}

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

              text-white

              backdrop-blur
            "
          >
            <FaHotel />
            Premium Hotels Across India
          </span>

          {/* Heading */}

          <h1
            className="
              mt-8

              text-4xl
              font-extrabold

              leading-tight

              text-white

              sm:text-5xl

              lg:text-6xl
            "
          >
            Find Your Perfect
            <br />
            Hotel Stay
          </h1>

          {/* Description */}

          <p
            className="
              mt-6

              max-w-2xl

              text-lg
              leading-8

              text-slate-200
            "
          >
            Explore handpicked hotels across India with verified reviews,
            premium amenities, flexible cancellation options and the best
            available prices.
          </p>

          {/* Buttons */}

          <div
            className="
              mt-10

              flex
              flex-wrap
              gap-4
            "
          >
            <Link
              to="#hotel-list"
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
              "
            >
              Explore Hotels
              <FaArrowRight />
            </Link>

            <Link
              to="/contact"
              className="
                rounded-xl

                border
                border-white/30

                bg-white/10

                px-8
                py-4

                font-semibold

                text-white

                backdrop-blur

                transition
                duration-300

                hover:bg-white/20
              "
            >
              Contact Us
            </Link>
          </div>

          {/* Statistics */}

          <div
            className="
              mt-16

              grid
              grid-cols-1

              gap-6

              sm:grid-cols-3
            "
          >
            <div
              className="
                rounded-2xl

                bg-white/10

                p-6

                backdrop-blur
              "
            >
              <FaHotel
                className="
                  text-3xl

                  text-sky-400
                "
              />

              <h3
                className="
                  mt-4

                  text-3xl
                  font-bold

                  text-white
                "
              >
                500+
              </h3>

              <p className="mt-2 text-slate-300">Verified Hotels</p>
            </div>

            <div
              className="
                rounded-2xl

                bg-white/10

                p-6

                backdrop-blur
              "
            >
              <FaLocationDot
                className="
                  text-3xl

                  text-sky-400
                "
              />

              <h3
                className="
                  mt-4

                  text-3xl
                  font-bold

                  text-white
                "
              >
                100+
              </h3>

              <p className="mt-2 text-slate-300">Destinations</p>
            </div>

            <div
              className="
                rounded-2xl

                bg-white/10

                p-6

                backdrop-blur
              "
            >
              <FaStar
                className="
                  text-3xl

                  text-yellow-400
                "
              />

              <h3
                className="
                  mt-4

                  text-3xl
                  font-bold

                  text-white
                "
              >
                4.8
              </h3>

              <p className="mt-2 text-slate-300">Average Rating</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
