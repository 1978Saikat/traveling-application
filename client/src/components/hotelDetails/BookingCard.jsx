import {
  FaCircleCheck,
  FaClock,
  FaUserGroup,
  FaCalendarDays,
  FaTag,
} from "react-icons/fa6";

export default function BookingCard({ hotel }) {
  if (!hotel) return null;

  const booking = hotel.booking;

  return (
    <aside className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
      {/* Price */}

      <div className="border-b border-gray-200 pb-6">
        <div className="flex items-end gap-3">
          <span className="text-4xl font-bold text-slate-900">
            ₹{booking.startingPrice.toLocaleString("en-IN")}
          </span>

          <span className="mb-1 text-lg text-gray-400 line-through">
            ₹{booking.originalPrice.toLocaleString("en-IN")}
          </span>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-red-100 px-3 py-1 text-sm font-semibold text-red-600">
            {booking.discount}% OFF
          </span>

          <span className="text-sm text-gray-500">{booking.taxes}</span>
        </div>
      </div>

      {/* Booking Info */}

      <div className="mt-6 space-y-5 flex flex-nowrap justify-between">
        <div className="flex items-center gap-3 m-0">
          <FaCalendarDays className="text-sky-600" />

          <div>
            <p className="text-sm text-gray-500">Check-in</p>

            <p className="font-semibold">{booking.checkIn}</p>
          </div>
        </div>

        <div className="flex items-center gap-3 m-0">
          <FaClock className="text-sky-600" />

          <div>
            <p className="text-sm text-gray-500">Check-out</p>

            <p className="font-semibold">{booking.checkOut}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <FaUserGroup className="text-sky-600" />

          <div>
            <p className="text-sm text-gray-500">Guests</p>

            <p className="font-semibold">{hotel.guests} Guests</p>
          </div>
        </div>
      </div>

      {/* Benefits */}

      <div className="mt-8 rounded-2xl bg-slate-50 p-5">
        <h3 className="mb-4 text-lg font-bold text-slate-900">Included</h3>

        <div className="space-y-3 sm:flex sm:justify-between flex-wrap">
          {booking.breakfast && (
            <div className="flex items-center gap-3 m-0">
              <FaCircleCheck className="text-green-600" />
              <span>Breakfast Included</span>
            </div>
          )}

          {booking.freeCancellation && (
            <div className="flex items-center gap-3 m-0">
              <FaCircleCheck className="text-green-600" />
              <span>Free Cancellation</span>
            </div>
          )}

          {!booking.payAtHotel && (
            <div className="flex items-center gap-3">
              <FaCircleCheck className="text-green-600" />
              <span>Instant Confirmation</span>
            </div>
          )}
        </div>
      </div>

      {/* Availability */}

      <div className="mt-8 rounded-2xl border border-orange-200 bg-orange-50 p-4">
        <div className="flex items-center gap-3">
          <FaTag className="text-orange-600" />

          <div>
            <p className="font-semibold text-orange-700">
              Only {booking.roomsLeft} room
              {booking.roomsLeft > 1 ? "s" : ""} left!
            </p>

            <p className="text-sm text-orange-600">
              Book now before it's sold out.
            </p>
          </div>
        </div>
      </div>

      {/* CTA */}

      <button
        className="
          mt-8
          w-full
          rounded-2xl
          bg-sky-600
          py-4
          text-lg
          font-semibold
          text-white
          transition
          hover:bg-sky-700
        "
      >
        Reserve Now
      </button>

      <button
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

      <p className="mt-5 text-center text-sm text-gray-500">
        You won't be charged yet.
      </p>
    </aside>
  );
}
