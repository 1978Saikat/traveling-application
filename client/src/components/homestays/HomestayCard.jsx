/* ==========================================================
   HomestayCard.jsx

   Purpose:
   --------
   Displays a single homestay.

   Displays:
   • Image
   • Featured Badge
   • Property Type
   • Rating
   • Name
   • Location
   • Host
   • Amenities
   • Experiences
   • Pricing
   • CTA

========================================================== */

import { Link } from "react-router-dom";

import {
  FaLocationDot,
  FaStar,
  FaUser,
  FaUsers,
  FaHouse,
  FaWifi,
  FaUtensils,
  FaArrowRight,
} from "react-icons/fa6";

export default function HomestayCard({ homestay }) {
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
          src={homestay.thumbnail}
          alt={homestay.name}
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

        {homestay.featured && (
          <span
            className="
              absolute
              left-5
              top-5

              rounded-full

              bg-emerald-600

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

        {/* Type */}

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
          {homestay.type}
        </span>
      </div>

      {/* Content */}

      <div className="p-6">
        {/* Rating */}

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FaStar className="text-yellow-500" />

            <span className="font-bold">{homestay.rating.score}</span>

            <span className="text-slate-500">
              ({homestay.rating.reviews} reviews)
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
          {homestay.name}
        </h3>

        {/* Location */}

        <div className="mt-3 flex items-center gap-2 text-slate-600">
          <FaLocationDot className="text-emerald-600" />

          <span>
            {homestay.location.city}, {homestay.location.state}
          </span>
        </div>

        {/* Host */}

        <div className="mt-3 flex items-center gap-2 text-slate-600">
          <FaUser className="text-emerald-600" />

          <span>
            Hosted by <strong>{homestay.host.name}</strong>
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
          {homestay.shortDescription}
        </p>

        {/* Capacity */}

        <div className="mt-5 flex flex-wrap gap-4 text-sm text-slate-600">
          <div className="flex items-center gap-2">
            <FaUsers />
            {homestay.capacity.guests} Guests
          </div>

          <div className="flex items-center gap-2">
            <FaHouse />
            {homestay.capacity.bedrooms} Bedrooms
          </div>
        </div>

        {/* Amenities */}

        <div className="mt-6 flex flex-wrap gap-2">
          {homestay.amenities.slice(0, 4).map((item) => (
            <span
              key={item}
              className="
                rounded-full

                bg-emerald-50

                px-3
                py-2

                text-sm
                font-medium

                text-emerald-700
              "
            >
              {item}
            </span>
          ))}
        </div>

        {/* Experiences */}

        <div className="mt-6">
          <h4 className="mb-3 font-semibold text-slate-900">
            Local Experiences
          </h4>

          <div className="flex flex-wrap gap-2">
            {homestay.experiences.map((item) => (
              <span
                key={item}
                className="
                  rounded-full

                  bg-orange-50

                  px-3
                  py-2

                  text-sm

                  text-orange-700
                "
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Policies */}

        <div className="mt-6 flex flex-wrap gap-4 text-sm">
          {homestay.policies.breakfastIncluded && (
            <div className="flex items-center gap-2 text-emerald-700">
              <FaUtensils />
              Breakfast Included
            </div>
          )}

          <div className="flex items-center gap-2 text-emerald-700">
            <FaWifi />
            Free WiFi
          </div>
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
            <p className="text-sm text-slate-500">Starting from</p>

            <div className="flex items-center gap-3">
              <span className="text-3xl font-bold text-slate-900">
                ₹{homestay.pricing.current.toLocaleString()}
              </span>

              <span className="text-slate-400 line-through">
                ₹{homestay.pricing.original.toLocaleString()}
              </span>
            </div>

            <p className="text-sm text-slate-500">per night</p>
          </div>

          <Link
            to={`/homestays/${homestay.slug}`}
            className="
              inline-flex
              items-center
              gap-3

              rounded-xl

              bg-emerald-600

              px-6
              py-3

              font-semibold

              text-white

              transition

              hover:bg-emerald-700
            "
          >
            View
            <FaArrowRight />
          </Link>
        </div>
      </div>
    </article>
  );
}
