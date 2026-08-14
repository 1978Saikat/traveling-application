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

import thumbnailCab from "@/assets/images/cab-services/thumbnail.jpg";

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

        grid
        grid-cols-1
        gap-2
        md:grid-cols-[25%_74%]
      "
    >
      {/* Image */}

      <div className="relative h-auto overflow-hidden">
        <img
          src={thumbnailCab}
          alt={cab.name}
          loading="lazy"
          className="
            h-full
            w-full

            object-cover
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

              hidden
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

      <div className="p-4">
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

        <div
          className="grid
          grid-cols-1
          gap-x-10
          md:grid-cols-[40%_56%]"
        >
          <div>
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
          </div>

          <div>
            {/* Specifications */}
            <div
              className="mt-4 grid
              grid-cols-2
              gap-x-6 gap-y-2 text-sm text-slate-700"
            >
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
                {cab.fuelType} Petrol
              </div>

              <div className="flex items-center gap-2">
                <FaCarSide className="text-sky-600" />
                {cab.transmission} SUV
              </div>

              {/* Extra Features */}
              <div className="mt-0 flex flex-wrap gap-4 text-sm">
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
            </div>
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

        {/* Description */}
        <p
          className="
            mt-5

            leading-7

            text-slate-600
          "
        >
          {cab.shortDescription} Lorem ipsum dolor sit amet consectetur
          adipisicing elit. Perferendis earum alias reiciendis ipsum sed
          repudiandae similique voluptas! Assumenda, totam dolorem? Vero eveniet
          voluptatem omnis voluptate asperiores natus, nostrum odio iste.
        </p>

        {/* Footer */}

        <div
          className="
            mt-8

            flex
            flex-wrap
            sm:flex-nowrap
            items-center

            gap-y-4
            sm:gap-y-auto

            justify-center
            sm:justify-between
          "
        >
          <div className="w-full sm:w-auto">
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

              w-full
              sm:w-auto

              rounded-xl

              bg-sky-600

              px-6
              py-3

              font-semibold

              text-white

              justify-center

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
