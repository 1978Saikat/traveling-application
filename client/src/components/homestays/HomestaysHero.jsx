/* ==========================================================
   HomestaysHero.jsx

   Purpose:
   --------
   Hero section of the Homestays page.

   Displays:
   • Background Image
   • Heading
   • Subtitle
   • CTA Button

   Future Backend:
   ---------------
   Hero content can be managed from
   the Admin Dashboard.

========================================================== */

import { Link } from "react-router-dom";

import { FaArrowRight } from "react-icons/fa6";

import heroImage from "@/assets/images/homestays/homestays-hero.jpg";

export default function HomestaysHero() {
  return (
    <section
      className="
        relative

        flex

        items-center
        justify-center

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

          bg-cover
          bg-center
          bg-no-repeat
        "
        style={{
          backgroundImage: `url(${heroImage})`,
        }}
      />

      {/* ======================================
          Overlay
      ======================================= */}

      <div
        className="
          absolute
          inset-0

          bg-gradient-to-r

          from-slate-950/80
          via-slate-900/60
          to-slate-900/40
        "
      />

      {/* ======================================
          Hero Content
      ======================================= */}

      <div
        className="
          relative
          z-10

          mx-auto
          max-w-6xl

          px-6

          text-center
        "
      >
        {/* Badge */}

        <span
          className="
            inline-flex
            items-center

            rounded-full

            bg-emerald-500/20

            px-5
            py-2

            text-sm
            font-semibold
            uppercase
            tracking-widest

            text-emerald-200

            backdrop-blur
          "
        >
          Authentic Local Experiences
        </span>

        {/* Heading */}

        <h1
          className="
            mx-auto
            mt-8

            max-w-4xl

            text-5xl
            font-black

            leading-tight

            text-white

            md:text-6xl
          "
        >
          Stay Like a<span className="text-emerald-400"> Local,</span>
          <br />
          Feel Like Home
        </h1>

        {/* Description */}

        <p
          className="
            mx-auto
            mt-8

            max-w-3xl

            text-lg
            leading-8

            text-slate-200

            md:text-xl
          "
        >
          Discover charming family homes, countryside retreats, heritage houses,
          mountain cottages, and unforgettable hospitality across India's most
          beautiful destinations.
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
            to="#homestay-list"
            className="
              inline-flex
              items-center
              gap-3

              rounded-xl

              bg-emerald-600

              px-8
              py-4

              font-semibold

              text-white

              transition
              duration-300

              hover:bg-emerald-700
              hover:shadow-xl
              hover:shadow-emerald-900/30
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

              rounded-xl

              border
              border-white/40

              px-8
              py-4

              font-semibold

              text-white

              backdrop-blur

              transition
              duration-300

              hover:bg-white
              hover:text-slate-900
            "
          >
            Become a Host
          </Link>
        </div>

        {/* Quick Stats */}

        <div
          className="
            mt-20

            grid

            grid-cols-2
            gap-8

            md:grid-cols-4
          "
        >
          <div>
            <h3 className="text-4xl font-bold text-white">500+</h3>

            <p className="mt-2 text-slate-300">Verified Hosts</p>
          </div>

          <div>
            <h3 className="text-4xl font-bold text-white">150+</h3>

            <p className="mt-2 text-slate-300">Destinations</p>
          </div>

          <div>
            <h3 className="text-4xl font-bold text-white">10K+</h3>

            <p className="mt-2 text-slate-300">Happy Guests</p>
          </div>

          <div>
            <h3 className="text-4xl font-bold text-white">4.9★</h3>

            <p className="mt-2 text-slate-300">Average Rating</p>
          </div>
        </div>
      </div>
    </section>
  );
}
