/* ==========================================================
   CabHero.jsx

   Purpose:
   --------
   Hero section of the Cab Services page.

   Displays:
   • Background Image
   • Badge
   • Page Title
   • Description
   • CTA Button

   Future Enhancements:
   --------------------
   • Video Background
   • Dynamic Promotions
   • Seasonal Offers

========================================================== */

import { Link } from "react-router-dom";

import { FaArrowRight } from "react-icons/fa6";

import cabHeroImage from "@/assets/images/cab-services/cab-hero.jpg";

export default function CabHero() {
  return (
    <section
      className="
        relative

        flex
        min-h-[650px]

        items-center
        justify-center

        overflow-hidden
      "
    >
      {/* Background */}

      <div
        className="
          absolute
          inset-0

          bg-cover
          bg-center
          bg-no-repeat
        "
        style={{
          backgroundImage: `url(${cabHeroImage})`,
        }}
      />

      {/* Overlay */}

      <div
        className="
          absolute
          inset-0

          bg-slate-900/65
        "
      />

      {/* Content */}

      <div
        className="
          relative
          z-10

          mx-auto
          max-w-5xl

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

            bg-white/15

            px-5
            py-2

            text-sm
            font-semibold
            uppercase
            tracking-widest

            text-white

            backdrop-blur
          "
        >
          Reliable Cab Services
        </span>

        {/* Heading */}

        <h1
          className="
            mt-8

            text-4xl
            font-black

            leading-tight

            text-white

            sm:text-5xl

            lg:text-6xl
          "
        >
          Comfortable Rides
          <br />
          Wherever You Travel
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
          Book airport transfers, local sightseeing, outstation trips, and
          one-way rides with verified drivers and transparent pricing.
        </p>

        {/* CTA */}

        <Link
          to="/cab-services#cab-search"
          className="
            mt-10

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
            hover:shadow-xl
          "
        >
          Find Your Ride
          <FaArrowRight />
        </Link>
      </div>
    </section>
  );
}
