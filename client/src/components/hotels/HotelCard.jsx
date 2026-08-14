/* ==========================================================
   HotelCard.jsx

   Purpose:
   --------
   Reusable hotel card component.

   Displays:
   • Featured Badge
   • Wishlist Button (UI Ready)
   • Hotel Image
   • Rating
   • Hotel Name
   • Location
   • Amenities
   • Booking Badges
   • Price
   • View Details Button

   Future Backend:
   ---------------
   Receives a hotel object from API or MongoDB.

========================================================== */

import { Link } from "react-router-dom";

import {
  FaHeart,
  FaLocationDot,
  FaStar,
  FaWifi,
  FaCar,
  FaUtensils,
  FaArrowRight,
  FaCircleCheck,
} from "react-icons/fa6";

export default function HotelCard({ hotel }) {
  if (!hotel) return null;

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
      {/* ======================================
          Image
      ======================================= */}

      <div className="relative overflow-hidden">
        <img
          src={hotel.thumbnail}
          alt={hotel.name}
          loading="lazy"
          className="
            h-72
            w-full

            object-cover

            transition-transform
            duration-500

            group-hover:scale-110
          "
        />

        {/* Featured */}

        {hotel.featured && (
          <span
            className="
              absolute
              left-4
              top-4

              rounded-full

              bg-sky-600

              px-4
              py-2

              text-xs
              font-semibold

              text-white
            "
          >
            Featured
          </span>
        )}

        {/* Wishlist */}

        <button
          type="button"
          aria-label="Add to wishlist"
          className="
            absolute
            right-4
            top-4

            flex
            h-11
            w-11
            items-center
            justify-center

            rounded-full

            bg-white/90

            text-slate-700

            shadow

            transition

            hover:bg-red-500
            hover:text-white
          "
        >
          <FaHeart />
        </button>
      </div>

      {/* ======================================
          Content
      ======================================= */}

      <div className="p-6 flex flex-col h-[548px] sm:h-[490px]">
        {/* Rating */}

        <div
          className="
            flex
            items-center
            justify-between
          "
        >
          <div
            className="
              flex
              items-center
              gap-1

              text-yellow-500
            "
          >
            {Array.from({
              length: hotel.rating.stars,
            }).map((_, index) => (
              <FaStar key={index} />
            ))}
          </div>

          <div
            className="
              rounded-lg

              bg-green-600

              px-3
              py-1

              text-sm
              font-semibold

              text-white
            "
          >
            {hotel.rating.score}
          </div>
        </div>

        {/* Reviews */}

        <p
          className="
            mt-2

            text-sm

            text-slate-500
          "
        >
          {hotel.rating.reviews} Reviews
        </p>

        {/* Name */}

        <Link
          to={`/hotels/${hotel.slug}`}
          className="
            mt-4
            block

            text-2xl
            font-bold

            text-slate-900

            transition

            hover:text-sky-600
          "
        >
          {hotel.name}
        </Link>

        {/* Location */}

        <div
          className="
            mt-3

            flex
            items-center
            gap-2

            text-slate-600
          "
        >
          <FaLocationDot className="text-sky-600" />

          <span>
            {hotel.location.city}, {hotel.location.state}
          </span>
        </div>

        {/* Description */}

        <p
          className="
            mt-5

            line-clamp-2

            text-slate-600
          "
        >
          {hotel.shortDescription}
        </p>

        {/* Amenities */}

        <div
          className="
            mt-6

            flex
            flex-wrap
            gap-3
          "
        >
          <span
            className="
              flex
              items-center
              gap-2

              rounded-full

              bg-slate-100

              px-3
              py-2

              text-sm
            "
          >
            <FaWifi />
            WiFi
          </span>

          <span
            className="
              flex
              items-center
              gap-2

              rounded-full

              bg-slate-100

              px-3
              py-2

              text-sm
            "
          >
            <FaCar />
            Parking
          </span>

          <span
            className="
              flex
              items-center
              gap-2

              rounded-full

              bg-slate-100

              px-3
              py-2

              text-sm
            "
          >
            <FaUtensils />
            Restaurant
          </span>
        </div>

        {/* Booking Badges */}

        <div
          className="
            mt-6

            flex
            flex-wrap
            gap-3
          "
        >
          {hotel.policies.freeCancellation && (
            <span
              className="
                flex
                items-center
                gap-2

                text-sm
                font-medium

                text-green-600
              "
            >
              <FaCircleCheck />
              Free Cancellation
            </span>
          )}

          {hotel.policies.breakfastIncluded && (
            <span
              className="
                flex
                items-center
                gap-2

                text-sm
                font-medium

                text-green-600
              "
            >
              <FaCircleCheck />
              Breakfast Included
            </span>
          )}

          {hotel.policies.payAtProperty && (
            <span
              className="
                flex
                items-center
                gap-2

                text-sm
                font-medium

                text-green-600
              "
            >
              <FaCircleCheck />
              Pay at Property
            </span>
          )}
        </div>

        {/* Footer */}

        <div
          className="
            mt-auto

            flex
            items-end
            justify-between
          "
        >
          <div>
            <p
              className="
                text-sm

                text-slate-400

                line-through
              "
            >
              ₹{hotel.pricing.original}
            </p>

            <h3
              className="
                text-3xl
                font-bold

                text-slate-900
              "
            >
              ₹{hotel.pricing.current}
            </h3>

            <p
              className="
                text-sm

                text-slate-500
              "
            >
              Per Night
            </p>
          </div>

          <Link
            to={`/hotels/${hotel.slug}`}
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
            View Details
            <FaArrowRight />
          </Link>
        </div>
      </div>
    </article>
  );
}
