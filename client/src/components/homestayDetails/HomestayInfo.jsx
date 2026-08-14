import {
  FaLocationDot,
  FaStar,
  FaUser,
  FaUsers,
  FaHouse,
} from "react-icons/fa6";

/* ==========================================================
   Homestay Info

   Displays the main information of the selected homestay.

   Data comes directly from:
   src/data/homestays.js

   Expected prop:
   homestay
========================================================== */

export default function HomestayInfo({ homestay }) {
  if (!homestay) {
    return null;
  }

  return (
    <section
      className="
        rounded-3xl
        border
        border-slate-200
        bg-white
        p-6
        shadow-sm

        md:p-8
      "
    >
      {/* ==================================================
          HEADER
      ================================================== */}

      <div>
        {/* Type + Featured */}

        <div className="flex flex-wrap items-center gap-3">
          {homestay.type && (
            <span
              className="
                rounded-full
                bg-emerald-50
                px-4
                py-2
                text-sm
                font-semibold
                text-emerald-700
              "
            >
              {homestay.type}
            </span>
          )}

          {homestay.featured && (
            <span
              className="
                rounded-full
                bg-orange-50
                px-4
                py-2
                text-sm
                font-semibold
                text-orange-700
              "
            >
              Featured
            </span>
          )}
        </div>

        {/* Name */}

        <h1
          className="
            mt-5

            text-3xl
            font-bold
            leading-tight
            text-slate-900

            md:text-4xl
          "
        >
          {homestay.name}
        </h1>

        {/* Location */}

        {homestay.location && (
          <div
            className="
              mt-4
              flex
              flex-wrap
              items-center
              gap-2
              text-slate-600
            "
          >
            <FaLocationDot className="text-emerald-600" />

            <span>
              {homestay.location.city}, {homestay.location.state}
            </span>

            {homestay.location.country && (
              <span>, {homestay.location.country}</span>
            )}
          </div>
        )}
      </div>

      {/* ==================================================
          RATING
      ================================================== */}

      {homestay.rating && (
        <div
          className="
            mt-6
            flex
            flex-wrap
            items-center
            gap-3
          "
        >
          <div
            className="
              inline-flex
              items-center
              gap-2
              rounded-xl
              bg-yellow-50
              px-4
              py-2
            "
          >
            <FaStar className="text-yellow-500" />

            <span className="font-bold text-slate-900">
              {homestay.rating.score}
            </span>
          </div>

          {homestay.rating.reviews !== undefined && (
            <span className="text-slate-500">
              {homestay.rating.reviews} reviews
            </span>
          )}
        </div>
      )}

      {/* ==================================================
          DESCRIPTION
      ================================================== */}

      {(homestay.shortDescription || homestay.description) && (
        <div className="mt-8">
          <p
            className="
              text-base
              leading-8
              text-slate-600

              md:text-lg
            "
          >
            {homestay.shortDescription || homestay.description}
          </p>
        </div>
      )}

      {/* ==================================================
          HOST
      ================================================== */}

      {homestay.host && (
        <div
          className="
            mt-8
            border-t
            border-slate-200
            pt-6
          "
        >
          <div className="flex items-center gap-3">
            <div
              className="
                flex
                h-11
                w-11
                items-center
                justify-center
                rounded-full
                bg-emerald-50
                text-emerald-600
              "
            >
              <FaUser />
            </div>

            <div>
              <p className="text-sm text-slate-500">Hosted by</p>

              <p className="font-semibold text-slate-900">
                {homestay.host.name}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================
          PROPERTY DETAILS
      ================================================== */}

      {homestay.capacity && (
        <div
          className="
            mt-8
            grid
            grid-cols-1
            gap-4
            border-t
            border-slate-200
            pt-6

            sm:grid-cols-3
          "
        >
          {/* Guests */}

          {homestay.capacity.guests !== undefined && (
            <div
              className="
                flex
                items-center
                gap-3
                rounded-2xl
                bg-slate-50
                p-4
              "
            >
              <FaUsers className="text-emerald-600" />

              <div>
                <p className="text-sm text-slate-500">Guests</p>

                <p className="font-semibold text-slate-900">
                  {homestay.capacity.guests}
                </p>
              </div>
            </div>
          )}

          {/* Bedrooms */}

          {homestay.capacity.bedrooms !== undefined && (
            <div
              className="
                flex
                items-center
                gap-3
                rounded-2xl
                bg-slate-50
                p-4
              "
            >
              <FaHouse className="text-emerald-600" />

              <div>
                <p className="text-sm text-slate-500">Bedrooms</p>

                <p className="font-semibold text-slate-900">
                  {homestay.capacity.bedrooms}
                </p>
              </div>
            </div>
          )}

          {/* Bathrooms */}

          {homestay.capacity.bathrooms !== undefined && (
            <div
              className="
                flex
                items-center
                gap-3
                rounded-2xl
                bg-slate-50
                p-4
              "
            >
              <FaHouse className="text-emerald-600" />

              <div>
                <p className="text-sm text-slate-500">Bathrooms</p>

                <p className="font-semibold text-slate-900">
                  {homestay.capacity.bathrooms}
                </p>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
