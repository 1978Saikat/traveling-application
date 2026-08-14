/* ==========================================================
   HomestayCard.jsx

   Purpose:
   --------
   Displays a single homestay as a reusable listing card.

   Responsibilities:
   • Display homestay image
   • Display featured status
   • Display property type
   • Display rating and reviews
   • Display location and host
   • Display capacity
   • Display amenities and experiences
   • Display booking policies
   • Display pricing
   • Navigate to the homestay details page

   Route:
   ------
   /homestays/:slug

   Example:
   /homestays/green-valley-homestay

   Data Source:
   ------------
   Receives one homestay object through the `homestay` prop.

   Future Backend:
   ---------------
   This component does not depend on local data files.
   Later, the same component can display a homestay
   document received from MongoDB.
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

/* ==========================================================
   HOMESTAY CARD
========================================================== */

export default function HomestayCard({ homestay}) {
  /* --------------------------------------------------------
     Prevent rendering when no homestay object is provided.
  -------------------------------------------------------- */

  if (!homestay) {
    return null;
  }

  /* --------------------------------------------------------
     Read nested values safely.

     This protects the component from crashing if some
     optional data is missing in the future.
  -------------------------------------------------------- */


  const ratingScore = homestay.rating?.score ?? 0;
  const totalReviews = homestay.rating?.reviews ?? 0;

  const city = homestay.location?.city ?? "Unknown";
  const state = homestay.location?.state ?? "";

  const hostName = homestay.host?.name ?? "TravelMate Host";

  const guests = homestay.capacity?.guests ?? 0;
  const bedrooms = homestay.capacity?.bedrooms ?? 0;

  const amenities = homestay.amenities ?? [];
  const experiences = homestay.experiences ?? [];

  const currentPrice = homestay.pricing?.current ?? 0;
  const originalPrice = homestay.pricing?.original ?? 0;

  /* --------------------------------------------------------
     Use thumbnail for listing cards.

     The details page can use the full gallery later.
  -------------------------------------------------------- */

  const image =
    homestay.thumbnail ||
    homestay.images?.[0] ||
    "/images/placeholder-homestay.jpg";

  /* --------------------------------------------------------
     Detail page URL.

     The slug is the public identifier used in the URL.

     Example:
     /homestays/green-valley-homestay
  -------------------------------------------------------- */

  const detailsUrl = `/homestays/${homestay.slug}`;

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
      {/* ==================================================
          IMAGE
      ================================================== */}

      <div className="relative h-72 overflow-hidden">
        <img
          src={image}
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

        {/* ------------------------------------------------
            Featured Badge
        ------------------------------------------------ */}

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

        {/* ------------------------------------------------
            Property Type
        ------------------------------------------------ */}

        {homestay.type && (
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
              backdrop-blur
            "
          >
            {homestay.type}
          </span>
        )}
      </div>

      {/* ==================================================
          CARD CONTENT
      ================================================== */}

      <div className="p-6 flex flex-col min-h-[672px]">
        {/* ==================================================
            RATING
        ================================================== */}

        <div className="flex items-center gap-2">
          <FaStar className="text-yellow-500" />

          <span className="font-bold text-slate-900">{ratingScore}</span>

          <span className="text-slate-500">
            ({totalReviews.toLocaleString("en-IN")} reviews)
          </span>
        </div>

        {/* ==================================================
            HOMESTAY NAME
        ================================================== */}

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

        {/* ==================================================
            LOCATION
        ================================================== */}

        <div className="mt-3 flex items-start gap-2 text-slate-600">
          <FaLocationDot className="mt-1 shrink-0 text-emerald-600" />

          <span>
            {city}
            {state ? `, ${state}` : ""}
          </span>
        </div>

        {/* ==================================================
            HOST
        ================================================== */}

        <div className="mt-3 flex items-center gap-2 text-slate-600">
          <FaUser className="text-emerald-600" />

          <span>
            Hosted by <strong className="text-slate-800">{hostName}</strong>
          </span>
        </div>

        {/* ==================================================
            DESCRIPTION
        ================================================== */}

        {homestay.shortDescription && (
          <p
            className="
              mt-5
              leading-7
              text-slate-600
            "
          >
            {homestay.shortDescription}
          </p>
        )}

        {/* ==================================================
            CAPACITY
        ================================================== */}

        <div
          className="mt-5 flex flex-wrap gap-4 text-sm text-slate-600"
        >
          <div className="flex items-center gap-2">
            <FaUsers />
            {guests} Guests
          </div>

          <div className="flex items-center gap-2">
            <FaHouse />
            {bedrooms} Bedrooms
          </div>
        </div>

        {/* ==================================================
            AMENITIES
        ================================================== */}

        {amenities.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-2">
            {amenities.slice(0, 4).map((amenity) => (
              <span
                key={amenity}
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
                {amenity}
              </span>
            ))}
          </div>
        )}

        {/* ==================================================
            LOCAL EXPERIENCES
        ================================================== */}

        {experiences.length > 0 && (
          <div className="mt-6">
            <h4 className="mb-3 font-semibold text-slate-900">
              Local Experiences
            </h4>

            <div className="flex flex-wrap gap-2">
              {experiences.map((experience) => (
                <span
                  key={experience}
                  className="
                    rounded-full
                    bg-orange-50
                    px-3
                    py-2
                    text-sm
                    text-orange-700
                  "
                >
                  {experience}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* ==================================================
            POLICIES
        ================================================== */}

        <div className="mt-6 flex flex-wrap gap-4 text-sm">
          {homestay.policies?.breakfastIncluded && (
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

        {/* ==================================================
            CARD FOOTER
        ================================================== */}

        <div
          className="
            mt-auto
            flex
            items-end
            justify-between
            gap-5
          "
        >
          {/* ------------------------------------------------
              Pricing
          ------------------------------------------------ */}

          <div>
            <p className="text-sm text-slate-500">Starting from</p>

            <div className="flex flex-wrap items-center gap-3">
              <span
                className="
                  text-3xl
                  font-bold
                  text-slate-900
                "
              >
                ₹{currentPrice.toLocaleString("en-IN")}
              </span>

              {originalPrice > currentPrice && (
                <span className="text-slate-400 line-through">
                  ₹{originalPrice.toLocaleString("en-IN")}
                </span>
              )}
            </div>

            <p className="text-sm text-slate-500">per night</p>
          </div>

          {/* ------------------------------------------------
              View Details Button

              Uses the homestay slug so the correct
              homestay details page opens.
          ------------------------------------------------ */}

          <Link
            to={detailsUrl}
            aria-label={`View details for ${homestay.name}`}
            className="
              inline-flex
              shrink-0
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
