import { useNavigate } from "react-router-dom";
import {
  FaCircleCheck,
  FaClock,
  FaUserGroup,
  FaCalendarDays,
  FaTag,
} from "react-icons/fa6";

/*
============================================================
BookingCard.jsx

PURPOSE
------------------------------------------------------------
Displays the hotel's booking information in the right-side
booking panel of the Hotel Details page.

DATA SOURCE
------------------------------------------------------------
The selected hotel comes from:

    src/data/hotels.js

The component receives the complete hotel object:

    <BookingCard hotel={hotel} />

This component does NOT maintain its own hotel data.

IMPORTANT
------------------------------------------------------------
The hotel object is the single source of truth.

The component reads pricing, policies, availability and
guest information directly from the selected hotel.
============================================================
*/

export default function BookingCard({ hotel }) {

  const navigate = useNavigate();


  /*
  ==========================================================
  SAFETY CHECK
  ----------------------------------------------------------
  If no hotel is provided, there is nothing to display.
  ==========================================================
  */

  if (!hotel) return null;

  /*
  ==========================================================
  PRICING
  ----------------------------------------------------------
  Read the current and original prices from the hotel.

  Optional chaining and fallback values prevent the component
  from crashing if a value is temporarily unavailable.
  ==========================================================
  */

  const currentPrice = hotel.pricing?.current ?? hotel.price ?? 0;

  const originalPrice =
    hotel.pricing?.original ?? hotel.originalPrice ?? currentPrice;

  const discount =
    hotel.pricing?.discount ??
    hotel.discount ??
    (originalPrice > 0
      ? Math.round(((originalPrice - currentPrice) / originalPrice) * 100)
      : 0);

  const taxes = hotel.pricing?.taxes ?? hotel.taxes ?? "Taxes & fees included";

  /*
  ==========================================================
  POLICIES
  ----------------------------------------------------------
  Check-in, check-out and booking benefits come from the
  selected hotel's policies.
  ==========================================================
  */

  const checkIn = hotel.policies?.checkIn ?? "Not specified";

  const checkOut = hotel.policies?.checkOut ?? "Not specified";

  const freeCancellation = hotel.policies?.freeCancellation ?? false;

  const breakfastIncluded = hotel.policies?.breakfastIncluded ?? false;

  const payAtProperty = hotel.policies?.payAtProperty ?? false;

  /*
  ==========================================================
  AVAILABILITY
  ----------------------------------------------------------
  Availability belongs to the hotel.

  Example structure:

  availability: {
    roomsLeft: 2,
    status: "Limited Availability"
  }
  ==========================================================
  */

  const roomsLeft = hotel.availability?.roomsLeft ?? 0;

  const availabilityStatus =
    hotel.availability?.status ??
    (roomsLeft > 0 ? "Limited Availability" : "Sold Out");

  /*
  ==========================================================
  GUEST INFORMATION
  ----------------------------------------------------------
  The current hotel data contains a guests value.

  We use it directly rather than maintaining another booking
  data object.
  ==========================================================
  */

  const guests = hotel.guests ?? 2;

  /*
  ==========================================================
  AVAILABILITY STATE
  ----------------------------------------------------------
  Used to determine whether the Reserve button should be
  available.
  ==========================================================
  */

  const isAvailable = roomsLeft > 0;

  const handleBooking = () => {
    const bookingState = {
      propertyType: "hotel",
      propertyId: hotel.id,
      propertySlug: hotel.slug,
      guests: hotel.guests ?? 2,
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

  return (
    <aside
      className="
        rounded-3xl
        border
        border-gray-200
        bg-white
        p-5
        shadow-sm

        md:p-6
      "
    >
      {/* ==================================================
          PRICE SECTION
      ================================================== */}

      <div className="border-b border-gray-200 pb-6">
        {/* Current + Original Price */}

        <div className="flex flex-wrap items-end gap-3">
          <span className="text-4xl font-bold text-slate-900">
            ₹{currentPrice.toLocaleString("en-IN")}
          </span>

          {originalPrice > currentPrice && (
            <span className="mb-1 text-lg text-gray-400 line-through">
              ₹{originalPrice.toLocaleString("en-IN")}
            </span>
          )}
        </div>

        {/* Discount + Tax Information */}

        <div className="mt-3 flex flex-wrap items-center gap-3">
          {discount > 0 && (
            <span
              className="
                rounded-full
                bg-red-100
                px-3
                py-1

                text-sm
                font-semibold
                text-red-600
              "
            >
              {discount}% OFF
            </span>
          )}

          <span className="text-sm text-gray-500">{taxes}</span>
        </div>

        {/* Per Night */}

        <p className="mt-2 text-sm text-gray-500">Per night</p>
      </div>

      {/* ==================================================
          BOOKING INFORMATION
          --------------------------------------------------
          Check-in, check-out and guest information.
      ================================================== */}

      <div
        className="
          mt-6
          grid
          gap-5

          grid-cols-2
          md:grid-cols-3
          lg:grid-cols-2
        "
      >
        {/* Check-in */}

        <BookingInfo
          icon={<FaCalendarDays />}
          title="Check-in"
          value={checkIn}
        />

        {/* Check-out */}

        <BookingInfo icon={<FaClock />} title="Check-out" value={checkOut} />

        {/* Guests */}

        <BookingInfo
          icon={<FaUserGroup />}
          title="Guests"
          value={`${guests} Guests`}
        />
      </div>

      {/* ==================================================
          INCLUDED BENEFITS
      ================================================== */}

      {(breakfastIncluded || freeCancellation || !payAtProperty) && (
        <div
          className="
            mt-8
            rounded-2xl
            bg-slate-50
            p-5
          "
        >
          <h3 className="mb-4 text-lg font-bold text-slate-900">Included</h3>

          <div className="space-y-3">
            {/* Breakfast */}

            {breakfastIncluded && (
              <BookingBenefit>Breakfast Included</BookingBenefit>
            )}

            {/* Free Cancellation */}

            {freeCancellation && (
              <BookingBenefit>Free Cancellation</BookingBenefit>
            )}

            {/* Instant Confirmation */}

            {!payAtProperty && (
              <BookingBenefit>Instant Confirmation</BookingBenefit>
            )}
          </div>
        </div>
      )}

      {/* ==================================================
          AVAILABILITY
      ================================================== */}

      <div
        className={`
          mt-8
          rounded-2xl
          border
          p-4

          ${
            isAvailable
              ? "border-orange-200 bg-orange-50"
              : "border-red-200 bg-red-50"
          }
        `}
      >
        <div className="flex items-start gap-3">
          <FaTag
            className={
              isAvailable ? "mt-1 text-orange-600" : "mt-1 text-red-600"
            }
          />

          <div>
            {/* Availability Status */}

            <p
              className={`
                font-semibold
                ${isAvailable ? "text-orange-700" : "text-red-700"}
              `}
            >
              {isAvailable
                ? `Only ${roomsLeft} room${roomsLeft > 1 ? "s" : ""} left!`
                : "Sold Out"}
            </p>

            {/* Availability Description */}

            <p
              className={`
                text-sm
                ${isAvailable ? "text-orange-600" : "text-red-600"}
              `}
            >
              {isAvailable
                ? availabilityStatus
                : "This property is currently unavailable."}
            </p>
          </div>
        </div>
      </div>

      {/* ==================================================
          PRIMARY BOOKING BUTTON
      ================================================== */}

      <button
        type="button"
        onClick={handleBooking}
        disabled={!isAvailable}
        className={`
          mt-8
          w-full
          rounded-2xl
          py-4

          text-lg
          font-semibold

          transition

          ${
            isAvailable
              ? "bg-sky-600 text-white hover:bg-sky-700"
              : "cursor-not-allowed bg-gray-300 text-gray-500"
          }
        `}
      >
        {isAvailable ? "Reserve Now" : "Sold Out"}
      </button>

      {/* ==================================================
          SAVE FOR LATER
      ================================================== */}

      <button
        type="button"
        className="
          mt-4
          w-full
          rounded-2xl

          border
          border-sky-600

          py-4

          font-semibold
          text-sky-600

          transition

          hover:bg-sky-50
        "
      >
        Save for Later
      </button>

      {/* ==================================================
          PAYMENT MESSAGE
      ================================================== */}

      <p className="mt-5 text-center text-sm text-gray-500">
        You won't be charged yet.
      </p>
    </aside>
  );
}

/*
============================================================
BOOKING INFO
------------------------------------------------------------
Reusable component for:

- Check-in
- Check-out
- Guests

Keeping this separate avoids repeating the same markup.
============================================================
*/

function BookingInfo({ icon, title, value }) {
  return (
    <div className="flex items-start gap-3">
      <div
        className="
          flex
          h-10
          w-10
          shrink-0
          items-center
          justify-center

          rounded-full

          bg-sky-100
          text-sky-600
        "
      >
        {icon}
      </div>

      <div className="min-w-0">
        <p className="text-sm text-gray-500">{title}</p>

        <p className="font-semibold text-slate-900">{value}</p>
      </div>
    </div>
  );
}

/*
============================================================
BOOKING BENEFIT
------------------------------------------------------------
Reusable component for booking benefits such as:

- Breakfast Included
- Free Cancellation
- Instant Confirmation
============================================================
*/

function BookingBenefit({ children }) {
  return (
    <div className="flex items-center gap-3">
      <FaCircleCheck className="shrink-0 text-green-600" />

      <span className="font-medium text-slate-700">{children}</span>
    </div>
  );
}
