/* ==========================================================
   CabCard.jsx

   Purpose:
   --------
   Displays a single cab service.

   Displays:
   • Vehicle Image
   • Featured Badge
   • Vehicle Type
   • Vehicle Name
   • Location
   • Rating
   • Passenger Capacity
   • Luggage Capacity
   • Fuel Type
   • Transmission
   • Amenities
   • Trip Types
   • Pricing
   • Book Button

========================================================== */

import { Link } from "react-router-dom";

import {
  FaArrowRight,
  FaGasPump,
  FaLocationDot,
  FaSuitcaseRolling,
  FaStar,
  FaUsers,
  FaSnowflake,
  FaUserTie,
  FaCarSide,
} from "react-icons/fa6";

export default function CabCard({ cab }) {
  return (
    <article
      className="
        group

        overflow-hidden

        rounded-3xl

        border
        border-slate-200

        bg-white

        shadow-sm

        transition-all
        duration-300

        hover:-translate-y-2
        hover:shadow-xl
      "
    >
      {/* Image */}

      <div className="relative h-72 overflow-hidden">
        <img
          src={cab.thumbnail}
          alt={cab.name}
          loading="lazy"
          className="
            h-full
            w-full

            object-cover

            transition-transform
            duration-500

            group-hover:scale-110
          "
        />

        {/* Featured */}

        {cab.featured && (
          <span
            className="
              absolute
              left-5
              top-5

              rounded-full

              bg-sky-600

              px-4
              py-2

              text-xs
              font-bold

              text-white
            "
          >
            Featured
          </span>
        )}

        {/* Vehicle Type */}

        <span
          className="
            absolute
            right-5
            top-5

            rounded-full

            bg-white/90

            px-4
            py-2

            text-sm
            font-semibold

            text-slate-900
          "
        >
          {cab.vehicleType}
        </span>
      </div>

      {/* Content */}

      <div className="p-6">
        {/* Rating */}

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FaStar className="text-yellow-500" />

            <span className="font-bold">{cab.rating.score}</span>

            <span className="text-slate-500">
              ({cab.rating.reviews} reviews)
            </span>
          </div>
        </div>

        {/* Name */}

        <h3
          className="
            mt-4

            text-2xl
            font-bold

            text-slate-900
          "
        >
          {cab.name}
        </h3>

        {/* Location */}

        <div className="mt-3 flex items-center gap-2 text-slate-600">
          <FaLocationDot className="text-sky-600" />

          <span>
            {cab.location.city}, {cab.location.state}
          </span>
        </div>

        {/* Description */}

        <p
          className="
            mt-5

            leading-7

            text-slate-600
          "
        >
          {cab.shortDescription}
        </p>

        {/* Specifications */}

        <div className="mt-6 grid grid-cols-2 gap-4 text-sm text-slate-700">
          <div className="flex items-center gap-2">
            <FaUsers className="text-sky-600" />
            {cab.capacity.passengers} Passengers
          </div>

          <div className="flex items-center gap-2">
            <FaSuitcaseRolling className="text-sky-600" />
            {cab.capacity.luggage} Bags
          </div>

          <div className="flex items-center gap-2">
            <FaGasPump className="text-sky-600" />
            {cab.fuelType}
          </div>

          <div className="flex items-center gap-2">
            <FaCarSide className="text-sky-600" />
            {cab.transmission}
          </div>
        </div>

        {/* Amenities */}

        <div className="mt-6 flex flex-wrap gap-2">
          {cab.amenities.slice(0, 4).map((item) => (
            <span
              key={item}
              className="
                rounded-full

                bg-sky-50

                px-3
                py-2

                text-sm
                font-medium

                text-sky-700
              "
            >
              {item}
            </span>
          ))}
        </div>

        {/* Extra Features */}

        <div className="mt-6 flex flex-wrap gap-4 text-sm">
          {cab.airConditioned && (
            <div className="flex items-center gap-2 text-emerald-700">
              <FaSnowflake />
              Air Conditioned
            </div>
          )}

          {cab.driverIncluded && (
            <div className="flex items-center gap-2 text-emerald-700">
              <FaUserTie />
              Driver Included
            </div>
          )}
        </div>

        {/* Trip Types */}

        <div className="mt-6 flex flex-wrap gap-2">
          {cab.tripTypes.map((trip) => (
            <span
              key={trip}
              className="
                rounded-full

                bg-orange-50

                px-3
                py-2

                text-sm

                text-orange-700
              "
            >
              {trip}
            </span>
          ))}
        </div>

        {/* Footer */}

        <div
          className="
            mt-8

            flex
            items-center
            justify-between
          "
        >
          <div>
            <p className="text-sm text-slate-500">Starting From</p>

            <div className="flex items-center gap-3">
              <span className="text-3xl font-bold text-slate-900">
                ₹{cab.pricing.current.toLocaleString()}
              </span>

              <span className="text-slate-400 line-through">
                ₹{cab.pricing.original.toLocaleString()}
              </span>
            </div>

            <p className="text-sm text-slate-500">{cab.pricing.unit}</p>
          </div>

          <Link
            to={`/cab-services/${cab.slug}`}
            className="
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

              hover:bg-sky-700
            "
          >
            Book Now
            <FaArrowRight />
          </Link>
        </div>
      </div>
    </article>
  );
}
