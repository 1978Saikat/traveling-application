/* ==========================================================
   BusinessHours.jsx

   Purpose:
   --------
   Displays TravelMate's weekly business hours.

   Features:
   ---------
   • Dynamic schedule
   • Today's availability ready
   • Responsive design
   • Professional UI

   Data Source:
   ------------
   src/data/contact.js

   Future Enhancements:
   --------------------
   • Highlight current day
   • Live Open / Closed status
   • Holiday schedule
   • Backend integration

========================================================== */

import { FaClock } from "react-icons/fa6";
import { businessHours } from "@/data/contact";

export default function BusinessHours() {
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
          <FaClock className="text-xl" />
        </div>

        <div>
          <h2
            className="
              text-2xl
              font-bold

              text-slate-900
            "
          >
            Business Hours
          </h2>

          <p
            className="
              mt-1

              text-slate-600
            "
          >
            Our travel experts are available during the following hours.
          </p>
        </div>
      </div>

      {/* ======================================
          Business Hours List
      ======================================= */}

      <div className="mt-8">
        {businessHours.map((item) => (
          <div
            key={item.id}
            className="
              flex
              items-center
              justify-between

              border-b
              border-slate-100

              py-4

              last:border-none
            "
          >
            {/* Day */}

            <span
              className="
                font-medium

                text-slate-800
              "
            >
              {item.day}
            </span>

            {/* Hours */}

            <span
              className={`
                rounded-full

                px-4
                py-1.5

                text-sm
                font-medium

                ${
                  item.hours === "Closed"
                    ? "bg-red-100 text-red-600"
                    : "bg-green-100 text-green-700"
                }
              `}
            >
              {item.hours}
            </span>
          </div>
        ))}
      </div>

      {/* ======================================
          Footer Note
      ======================================= */}

      <div
        className="
          mt-8

          rounded-2xl

          bg-sky-50

          p-5
        "
      >
        <p
          className="
            text-sm
            leading-7

            text-slate-600
          "
        >
          For urgent booking assistance outside business hours, you can still
          send us an email. Our support team will respond as soon as possible on
          the next working day.
        </p>
      </div>
    </section>
  );
}
