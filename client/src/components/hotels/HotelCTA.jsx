/* ==========================================================
   HotelsCTA.jsx

   Purpose:
   --------
   Final Call-To-Action section for the Hotels page.

   Displays:
   • Background Image
   • Heading
   • Description
   • Explore Hotels Button
   • Contact Us Button

   Future Backend:
   ---------------
   CTA content can be managed from the
   Admin Dashboard.

========================================================== */

import { Link } from "react-router-dom";

import { FaArrowRight, FaPhone } from "react-icons/fa6";

import hotelsCTAImage from "@/assets/images/hotels/hotels-cta.jpg";

export default function HotelsCTA() {
  return (
    <section
      className="
        relative

        overflow-hidden

        py-28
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
          backgroundImage: `url(${hotelsCTAImage})`,
        }}
      />

      {/* Overlay */}

      <div
        className="
          absolute
          inset-0

          bg-slate-900/70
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
            inline-block

            rounded-full

            bg-white/15

            px-5
            py-2

            text-sm
            font-semibold
            uppercase
            tracking-wider

            text-white

            backdrop-blur
          "
        >
          Your Perfect Stay Awaits
        </span>

        {/* Heading */}

        <h2
          className="
            mt-8

            text-4xl
            font-bold

            leading-tight

            text-white

            lg:text-5xl
          "
        >
          Find Your Next
          <br />
          Comfortable Stay
        </h2>

        {/* Description */}

        <p
          className="
            mx-auto
            mt-8

            max-w-3xl

            text-lg
            leading-8

            text-slate-200
          "
        >
          Discover carefully selected hotels, premium hospitality, trusted
          reviews, and secure bookings across India's most beautiful
          destinations.
        </p>

        {/* Buttons */}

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
            to="/hotels"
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
              hover:shadow-xl
            "
          >
            Explore Hotels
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
              border-white

              bg-white/10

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
            <FaPhone />
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
