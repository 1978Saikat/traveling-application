import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaCalendarDays,
  FaUsers,
  FaMinus,
  FaPlus,
  FaArrowRight,
  FaCheck,
} from "react-icons/fa6";

/* ==========================================================
   Booking Card

   Displays booking information for the selected homestay.

   Data source:
   src/data/homestays.js

   Expected prop:
   homestay
========================================================== */

export default function BookingCard({ homestay }) {
  const navigate = useNavigate();

  const [guests, setGuests] = useState(1);

  if (!homestay) {
    return null;
  }

  /* ========================================================
     EXISTING HOMESTAY DATA
  ======================================================== */

  const currentPrice = homestay.pricing?.current ?? 0;
  const originalPrice = homestay.pricing?.original ?? 0;

  const maxGuests = homestay.capacity?.guests ?? 1;

  const hasDiscount = originalPrice > currentPrice && currentPrice > 0;

  const savings = hasDiscount ? originalPrice - currentPrice : 0;

  /* ========================================================
     GUEST HANDLERS
  ======================================================== */

  const decreaseGuests = () => {
    setGuests((current) => Math.max(1, current - 1));
  };

  const increaseGuests = () => {
    setGuests((current) => Math.min(maxGuests, current + 1));
  };

  /* ========================================================
     BOOKING HANDLER

     Current booking flow:
     Homestay Details → Booking
  ======================================================== */

  const handleBooking = () => {
    const bookingState = {
      propertyType: "homestay",
      propertyId: homestay.id,
      propertySlug: homestay.slug,
      guests: guests,
    };

    const isLoggedIn = localStorage.getItem("travelmateAuth");

    if (!isLoggedIn) {
      navigate("/login", {
        state: {
          from: "/booking",
          bookingState,
        },
      });

      return;
    }

    navigate("/booking", {
      state: bookingState,
    });
  };

  /* ========================================================
     RENDER
  ======================================================== */

  return (
    <div
      className="
        overflow-hidden
        rounded-3xl
        border
        border-slate-200
        bg-white
        shadow-lg
      "
    >
      {/* ==================================================
          PRICE
      ================================================== */}

      <div className="border-b border-slate-200 p-6">
        <p className="text-sm text-slate-500">Starting from</p>

        <div className="mt-2 flex flex-wrap items-baseline gap-3">
          <span
            className="
              text-3xl
              font-bold
              text-slate-900
            "
          >
            ₹{currentPrice.toLocaleString()}
          </span>

          {hasDiscount && (
            <span
              className="
                text-sm
                text-slate-400
                line-through
              "
            >
              ₹{originalPrice.toLocaleString()}
            </span>
          )}
        </div>

        <p className="mt-1 text-sm text-slate-500">per night</p>

        {hasDiscount && (
          <div
            className="
              mt-4
              inline-flex
              items-center
              rounded-full
              bg-emerald-50
              px-3
              py-2
              text-sm
              font-semibold
              text-emerald-700
            "
          >
            Save ₹{savings.toLocaleString()}
          </div>
        )}
      </div>

      {/* ==================================================
          BOOKING FORM
      ================================================== */}

      <div className="space-y-5 p-6">
        {/* ----------------------------------------------
            DATES
        ---------------------------------------------- */}

        <div>
          <label
            htmlFor="homestay-checkin"
            className="
              mb-2
              block
              text-sm
              font-semibold
              text-slate-900
            "
          >
            Check-in
          </label>

          <div className="relative">
            <FaCalendarDays
              className="
                pointer-events-none
                absolute
                left-4
                top-1/2
                -translate-y-1/2
                text-emerald-600
              "
            />

            <input
              id="homestay-checkin"
              type="date"
              className="
                w-full
                rounded-xl
                border
                border-slate-300
                bg-white
                py-3
                pl-11
                pr-4
                text-slate-900
                outline-none
                transition
                focus:border-emerald-500
                focus:ring-2
                focus:ring-emerald-100
              "
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="homestay-checkout"
            className="
              mb-2
              block
              text-sm
              font-semibold
              text-slate-900
            "
          >
            Check-out
          </label>

          <div className="relative">
            <FaCalendarDays
              className="
                pointer-events-none
                absolute
                left-4
                top-1/2
                -translate-y-1/2
                text-emerald-600
              "
            />

            <input
              id="homestay-checkout"
              type="date"
              className="
                w-full
                rounded-xl
                border
                border-slate-300
                bg-white
                py-3
                pl-11
                pr-4
                text-slate-900
                outline-none
                transition
                focus:border-emerald-500
                focus:ring-2
                focus:ring-emerald-100
              "
            />
          </div>
        </div>

        {/* ----------------------------------------------
            GUESTS
        ---------------------------------------------- */}

        <div>
          <div
            className="
              mb-2
              flex
              items-center
              justify-between
            "
          >
            <label
              className="
                text-sm
                font-semibold
                text-slate-900
              "
            >
              Guests
            </label>

            <span className="text-xs text-slate-500">Up to {maxGuests}</span>
          </div>

          <div
            className="
              flex
              items-center
              justify-between
              rounded-xl
              border
              border-slate-300
              px-4
              py-3
            "
          >
            <div className="flex items-center gap-3">
              <FaUsers className="text-emerald-600" />

              <span className="font-medium text-slate-900">
                {guests} {guests === 1 ? "Guest" : "Guests"}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={decreaseGuests}
                disabled={guests <= 1}
                aria-label="Decrease guests"
                className="
                  flex
                  h-8
                  w-8
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-slate-300
                  text-slate-600
                  transition
                  hover:border-emerald-500
                  hover:text-emerald-600
                  disabled:cursor-not-allowed
                  disabled:opacity-40
                "
              >
                <FaMinus className="text-xs" />
              </button>

              <button
                type="button"
                onClick={increaseGuests}
                disabled={guests >= maxGuests}
                aria-label="Increase guests"
                className="
                  flex
                  h-8
                  w-8
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-slate-300
                  text-slate-600
                  transition
                  hover:border-emerald-500
                  hover:text-emerald-600
                  disabled:cursor-not-allowed
                  disabled:opacity-40
                "
              >
                <FaPlus className="text-xs" />
              </button>
            </div>
          </div>
        </div>

        {/* ==================================================
            BOOKING BUTTON
        ================================================== */}

        <button
          type="button"
          onClick={handleBooking}
          className="
            inline-flex
            w-full
            items-center
            justify-center
            gap-3
            rounded-xl
            bg-emerald-600
            px-6
            py-4
            font-semibold
            text-white
            transition
            duration-300
            hover:bg-emerald-700
            hover:shadow-lg
          "
        >
          Book Now
          <FaArrowRight />
        </button>

        {/* ==================================================
            INFORMATION
        ================================================== */}

        <p
          className="
            text-center
            text-xs
            leading-5
            text-slate-500
          "
        >
          You won't be charged yet.
        </p>
      </div>

      {/* ==================================================
          BENEFITS
      ================================================== */}

      <div
        className="
          border-t
          border-slate-200
          bg-slate-50
          p-6
        "
      >
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <FaCheck className="text-emerald-600" />

            <span className="text-sm text-slate-600">Trusted homestay</span>
          </div>

          <div className="flex items-center gap-3">
            <FaCheck className="text-emerald-600" />

            <span className="text-sm text-slate-600">Secure booking</span>
          </div>

          <div className="flex items-center gap-3">
            <FaCheck className="text-emerald-600" />

            <span className="text-sm text-slate-600">Local hospitality</span>
          </div>
        </div>
      </div>
    </div>
  );
}
