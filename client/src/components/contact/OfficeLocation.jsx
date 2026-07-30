/* ==========================================================
   OfficeLocation.jsx

   Purpose:
   --------
   Displays TravelMate's office location.

   Features:
   ---------
   • Google Map
   • Office Address
   • Get Directions Button

   Data Source:
   ------------
   src/data/contact.js

   Future Enhancements:
   --------------------
   • Interactive Google Maps
   • Multiple Office Locations
   • Nearby Landmarks
   • Backend Integration

========================================================== */

import { FaLocationDot, FaArrowUpRightFromSquare } from "react-icons/fa6";
import { officeLocation } from "@/data/contact";

export default function OfficeLocation() {
  return (
    <section
      className="
        rounded-3xl

        border
        border-slate-200

        bg-white

        p-6
        md:p-8

        shadow-sm
      "
    >
      {/* ======================================
          Section Heading
      ======================================= */}

      <div className="flex items-center gap-4">
        <div
          className="
            flex
            h-14
            w-14
            items-center
            justify-center

            rounded-full

            bg-sky-100

            text-sky-600
          "
        >
          <FaLocationDot className="text-xl" />
        </div>

        <div>
          <h2
            className="
              text-2xl
              font-bold

              text-slate-900
            "
          >
            Visit Our Office
          </h2>

          <p
            className="
              mt-1

              text-slate-600
            "
          >
            We'd love to meet you. Visit our office during business hours.
          </p>
        </div>
      </div>

      {/* ======================================
          Google Map
      ======================================= */}

      <div className="mt-8 overflow-hidden rounded-2xl">
        <iframe
          title="TravelMate Office Location"
          src="https://www.google.com/maps?q=Kolkata,West%20Bengal,India&z=13&output=embed"
          className="h-80 w-full border-0"
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>

      {/* ======================================
          Office Details
      ======================================= */}

      <div
        className="
          mt-8

          rounded-2xl

          border
          border-slate-200

          bg-slate-50

          p-6
        "
      >
        <h3
          className="
            text-xl
            font-semibold

            text-slate-900
          "
        >
          TravelMate Head Office
        </h3>

        <p
          className="
            mt-4

            leading-7

            text-slate-600
          "
        >
          {officeLocation.city}, {officeLocation.state},{" "}
          {officeLocation.country}
        </p>

        <a
          href={officeLocation.googleMap}
          target="_blank"
          rel="noopener noreferrer"
          className="
            mt-6

            inline-flex
            items-center
            gap-3

            rounded-xl

            bg-sky-600

            px-6
            py-3

            font-semibold

            text-white

            transition
            duration-300

            hover:bg-sky-700
            hover:shadow-lg
          "
        >
          <FaArrowUpRightFromSquare />
          Get Directions
        </a>
      </div>
    </section>
  );
}
