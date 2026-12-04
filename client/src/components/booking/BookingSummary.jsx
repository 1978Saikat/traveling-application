/* ==========================================================
   BookingSummary.jsx

   Purpose:
   --------
   Display a quick overview of the user's booking.

   This section remains visible while booking so the
   guest can always verify the selected hotel and room.

   Future Enhancements:
   --------------------
   • Live booking data
   • Dynamic guest count
   • Selected food package
   • Selected cab
   • Coupon discount
   • Live total price

   Learning Notes:
   ---------------
   Currently this component displays static demo data.

   Later we will receive the booking information from
   React Context / API.

========================================================== */

import {
  FaLocationDot,
  FaCalendarDays,
  FaMoon,
  FaUsers,
} from "react-icons/fa6";

export default function BookingSummary({ property, guests = 2 }) {
  const propertyImage =
    property?.thumbnail ||
    property?.images?.[0] ||
    property?.gallery?.[0] ||
    "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&auto=format&fit=crop&q=80";

  const propertyName = property?.name || "The Himalayan Retreat";

  const propertyAddress =
    property?.location?.address || "Mall Road, Darjeeling";

  const roomName =
    property?.roomTypes?.[0]?.name ||
    property?.type ||
    "Deluxe Mountain View Room";
  return (
    <aside
      className="
        top-24

        overflow-hidden

        rounded-3xl

        border
        border-gray-200

        bg-white

        shadow-sm
      "
    >
      {/* ==========================================
          Header
      ========================================== */}

      <div
        className="
          border-b
          border-gray-200

          px-4
          md:px-6
          py-3
          md:py-5
        "
      >
        <h2
          className="
            text-1xl
            md:text-2xl
            font-bold

            text-slate-900
          "
        >
          Booking Summary
        </h2>

        <p
          className="
            mt-1

            text-sm

            text-gray-500
          "
        >
          Review your reservation details.
        </p>
      </div>

      {/* ==========================================
          Hotel Information
      ========================================== */}

      <div className="p-4 md:p-6">
        {/* ======================================
            Hotel Image
        ======================================= */}

        <div className="overflow-hidden rounded-2xl">
          <img
            src={propertyImage}
            alt={propertyName}
            className="
              h-52
              w-full
              object-cover

              transition
              duration-500

              hover:scale-105
            "
          />
        </div>

        {/* ======================================
            Hotel Name
        ======================================= */}

        <div className="mt-5">
          <h3
            className="
              text-1xl
              md:text-2xl
              font-bold
              text-slate-900
            "
          >
            {propertyName}
          </h3>

          <div
            className="
              mt-2

              flex
              items-center
              gap-2

              text-gray-500
            "
          >
            <FaLocationDot className="text-sky-600" />

            <span className="text-sm">{propertyAddress}</span>
          </div>
        </div>

        {/* ======================================
            Room Name
        ======================================= */}

        <div
          className="
            mt-6

            rounded-2xl

            bg-slate-50

            p-4
          "
        >
          <p
            className="
              text-sm
              text-gray-500
            "
          >
            Selected Room
          </p>

          <h4
            className="
              mt-1

              text-lg
              font-semibold

              text-slate-900
            "
          >
            {roomName}
          </h4>
        </div>

        {/* ======================================
            Booking Details
        ======================================= */}

        <div
          className="
            mt-6

            space-y-4
          "
        >
          {/* Check-in */}

          <div
            className="
              flex
              items-center
              justify-between
            "
          >
            <div className="flex items-center gap-3">
              <FaCalendarDays className="text-sky-600" />

              <span className="text-gray-600">Check-in</span>
            </div>

            <span className="font-medium">15 Aug 2026</span>
          </div>

          {/* Check-out */}

          <div
            className="
              flex
              items-center
              justify-between
            "
          >
            <div className="flex items-center gap-3">
              <FaCalendarDays className="text-sky-600" />

              <span className="text-gray-600">Check-out</span>
            </div>

            <span className="font-medium">18 Aug 2026</span>
          </div>

          {/* Nights */}

          <div
            className="
              flex
              items-center
              justify-between
            "
          >
            <div className="flex items-center gap-3">
              <FaMoon className="text-indigo-600" />

              <span className="text-gray-600">Duration</span>
            </div>

            <span className="font-medium">3 Nights</span>
          </div>

          {/* Guests */}

          <div
            className="
              flex
              items-center
              justify-between
            "
          >
            <div className="flex items-center gap-3">
              <FaUsers className="text-green-600" />

              <span className="text-gray-600">Guests</span>
            </div>

            <span className="font-medium">
              {guests} {guests === 1 ? "Adult" : "Adults"}
            </span>
          </div>
        </div>
      </div>

      {/* ==========================================
          Selected Services
      ========================================== */}

      <div
        className="
          border-t
          border-gray-200

          px-6
          py-6
        "
      >
        {/* ======================================
            Food Package
        ======================================= */}

        <div
          className="
            flex
            items-center
            justify-between
          "
        >
          <div>
            <p
              className="
                text-sm
                text-gray-500
              "
            >
              Food Package
            </p>

            <h4
              className="
                mt-1

                font-semibold

                text-slate-900
              "
            >
              Breakfast Included
            </h4>
          </div>

          <span
            className="
              rounded-full

              bg-green-100

              px-3
              py-1

              text-xs
              font-semibold

              text-green-700
            "
          >
            Included
          </span>
        </div>

        {/* ======================================
            Cab Service
        ======================================= */}

        <div
          className="
            mt-6

            flex
            items-center
            justify-between
          "
        >
          <div>
            <p
              className="
                text-sm
                text-gray-500
              "
            >
              Airport Transfer
            </p>

            <h4
              className="
                mt-1

                font-semibold

                text-slate-900
              "
            >
              Sedan Cab
            </h4>
          </div>

          <span
            className="
              rounded-full

              bg-sky-100

              px-3
              py-1

              text-xs
              font-semibold

              text-sky-700
            "
          >
            Selected
          </span>
        </div>
      </div>

      {/* ==========================================
          Booking Status
      ========================================== */}

      <div
        className="
          border-t
          border-gray-200

          bg-slate-50

          px-6
          py-6
        "
      >
        <div
          className="
            rounded-2xl

            border
            border-green-200

            bg-green-50

            p-3
            md:p-5
          "
        >
          <h3
            className="
              text-lg
              font-semibold

              text-green-700
            "
          >
            Your booking is almost ready!
          </h3>

          <p
            className="
              mt-2

              text-sm
              leading-6

              text-slate-600
            "
          >
            Please review your booking details carefully before proceeding to
            payment. After successful payment, you'll receive your booking
            confirmation and e-ticket by email.
          </p>
        </div>
      </div>
    </aside>
  );
}
