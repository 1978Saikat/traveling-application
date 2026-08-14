import { Link } from "react-router-dom";

import {
  FaHeart,
  FaLocationDot,
  FaStar,
  FaCamera,
  FaWifi,
  FaCar,
  FaUtensils,
  FaMountain,
  FaCheck,
} from "react-icons/fa6";

/*
============================================================
HotelCard

Purpose:
Display one hotel from the Search Results page.

Data Source:
src/data/hotels.js

Important:
This component follows the existing hotel data structure.

For example:

hotel.pricing.current
hotel.pricing.original

hotel.rating.score
hotel.rating.reviews
hotel.rating.stars

hotel.policies.freeCancellation

hotel.availability.roomsLeft
============================================================
*/

export default function HotelCard({ hotel }) {
  /*
  ============================================================
  PRICE DATA

  We store the current and original prices in variables.

  This makes the JSX easier to read and avoids repeatedly
  accessing deeply nested properties.
  ============================================================
  */

  const currentPrice = hotel.pricing.current;
  const originalPrice = hotel.pricing.original;

  /*
  Calculate how much the customer saves.

  Example:

  Original price = ₹6499
  Current price  = ₹4999

  Saving = ₹1500
  */

  const savings = originalPrice - currentPrice;

  /*
  ============================================================
  LOCATION

  The hotel data stores location as an object:

  location: {
    city: "Darjeeling",
    state: "West Bengal",
    country: "India"
  }

  We create a readable location string for the card.
  ============================================================
  */

  const location = [hotel.location.city, hotel.location.state]
    .filter(Boolean)
    .join(", ");

  /*
  ============================================================
  PHOTO COUNT

  The hotel data stores images inside:

  hotel.images

  Therefore the number of photos is:

  hotel.images.length
  ============================================================
  */

  const photoCount = hotel.images?.length ?? 0;

  /*
  ============================================================
  AVAILABILITY

  The hotel data stores the remaining rooms inside:

  hotel.availability.roomsLeft
  ============================================================
  */

  const roomsLeft = hotel.availability.roomsLeft;

  return (
    <article
      className="
        overflow-hidden
        rounded-3xl
        border
        border-slate-200
        bg-white
        shadow-sm
        transition
        hover:shadow-lg
      "
    >
      <div
        className="
          flex
          flex-col

          xl:grid
          xl:grid-cols-[280px_1fr_180px]
        "
      >
        {/* ================================================= */}
        {/* IMAGE SECTION */}
        {/* ================================================= */}

        <div className="relative">
          {/*
          ----------------------------------------------------
          Hotel Thumbnail

          hotels.js uses:

          thumbnail:
            "/images/hotels/.../thumb.jpg"

          So we use hotel.thumbnail instead of hotel.image.
          ----------------------------------------------------
          */}

          <img
            src={hotel.thumbnail}
            alt={hotel.name}
            className="
              h-52
              w-full
              object-cover

              md:h-56

              xl:h-full
            "
          />

          {/* -----------------------------------------------
              Property Type
          ------------------------------------------------ */}

          <span
            className="
              absolute
              left-5
              top-5

              rounded-full
              bg-sky-600

              px-4
              py-2

              text-sm
              font-semibold
              text-white
            "
          >
            {hotel.type}
          </span>

          {/* -----------------------------------------------
              Wishlist Button

              This is currently UI only.
              Later we can connect it to wishlist state.
          ------------------------------------------------ */}

          <button
            type="button"
            aria-label={`Add ${hotel.name} to wishlist`}
            className="
              absolute
              right-5
              top-5

              flex
              h-12
              w-12
              items-center
              justify-center

              rounded-full
              bg-white/95

              shadow-lg

              transition

              hover:bg-red-500
              hover:text-white
            "
          >
            <FaHeart />
          </button>

          {/* -----------------------------------------------
              Photo Count

              hotel.images is an array, so we use its length.
          ------------------------------------------------ */}

          <div
            className="
              absolute
              bottom-5
              left-5

              flex
              items-center
              gap-2

              rounded-full
              bg-black/70

              px-4
              py-2

              text-sm
              font-medium
              text-white
            "
          >
            <FaCamera />
            {photoCount} Photos
          </div>
        </div>

        {/* ================================================= */}
        {/* HOTEL DETAILS */}
        {/* ================================================= */}

        <div
          className="
            flex
            flex-col

            p-6

            md:p-8
          "
        >
          {/* -----------------------------------------------
              Hotel Name
          ------------------------------------------------ */}

          <h2
            className="
              text-3xl
              font-bold
              text-slate-900
            "
          >
            {hotel.name}
          </h2>

          {/* -----------------------------------------------
              Location and Star Rating
          ------------------------------------------------ */}

          <div
            className="
              flex
              flex-wrap
              items-baseline
              justify-between
            "
          >
            {/* Location */}

            <div
              className="
                mt-3

                flex
                items-center
                gap-2

                text-gray-500
              "
            >
              <FaLocationDot className="text-sky-600" />

              {location}
            </div>

            {/* ---------------------------------------------
                Star Rating

                hotels.js stores:

                rating: {
                  stars: 4
                }

                So we use hotel.rating.stars.
            --------------------------------------------- */}

            <div
              className="
                mt-4

                flex
                items-center
                gap-1
              "
              aria-label={`${hotel.rating.stars} star property`}
            >
              {Array.from({
                length: hotel.rating.stars,
              }).map((_, index) => (
                <FaStar key={index} className="text-yellow-400" />
              ))}
            </div>

            {/* ---------------------------------------------
                Guest Rating

                hotels.js stores:

                rating: {
                  score: 9.1,
                  reviews: 245
                }
            --------------------------------------------- */}

            <div
              className="
                mt-6

                flex
                flex-wrap
                items-center
                gap-4
              "
            >
              {/* Rating Score */}

              <div
                className="
                  rounded-xl
                  bg-green-600

                  px-5
                  py-3

                  text-lg
                  font-bold
                  text-white
                "
              >
                {hotel.rating.score}
              </div>

              {/* Rating Description and Review Count */}

              <div>
                <p className="text-lg font-semibold">Excellent</p>

                <p className="text-gray-500">{hotel.rating.reviews} Reviews</p>
              </div>
            </div>
          </div>

          {/* =================================================
              AMENITIES
          ================================================= */}

          <div
            className="
              mt-8

              flex
              flex-wrap
              gap-3
            "
          >
            {/* Free WiFi */}

            {hotel.amenities.includes("Free WiFi") && (
              <div
                className="
                  flex
                  items-center
                  gap-2

                  rounded-full
                  bg-sky-50

                  px-4
                  py-2

                  text-sm
                "
              >
                <FaWifi className="text-sky-600" />
                Free WiFi
              </div>
            )}

            {/* Parking */}

            {hotel.amenities.includes("Parking") && (
              <div
                className="
                  flex
                  items-center
                  gap-2

                  rounded-full
                  bg-sky-50

                  px-4
                  py-2

                  text-sm
                "
              >
                <FaCar className="text-sky-600" />
                Parking
              </div>
            )}

            {/* Restaurant */}

            {hotel.amenities.includes("Restaurant") && (
              <div
                className="
                  flex
                  items-center
                  gap-2

                  rounded-full
                  bg-sky-50

                  px-4
                  py-2

                  text-sm
                "
              >
                <FaUtensils className="text-sky-600" />
                Restaurant
              </div>
            )}

            {/* Mountain View */}

            {hotel.amenities.includes("Mountain View") && (
              <div
                className="
                  flex
                  items-center
                  gap-2

                  rounded-full
                  bg-sky-50

                  px-4
                  py-2

                  text-sm
                "
              >
                <FaMountain className="text-sky-600" />
                Mountain View
              </div>
            )}
          </div>

          {/* =================================================
              BOOKING BENEFITS
          ================================================= */}

          <div
            className="
              mt-8

              flex
              flex-wrap
              gap-6
            "
          >
            {/* Free Cancellation */}

            {hotel.policies.freeCancellation && (
              <div
                className="
                  flex
                  items-center
                  gap-3
                  text-green-600
                "
              >
                <FaCheck />

                <span className="font-medium">Free Cancellation</span>
              </div>
            )}

            {/* Breakfast */}

            {hotel.policies.breakfastIncluded && (
              <div
                className="
                  flex
                  items-center
                  gap-3
                  text-green-600
                "
              >
                <FaCheck />

                <span className="font-medium">Breakfast Included</span>
              </div>
            )}

            {/* Pay at Property */}

            {hotel.policies.payAtProperty && (
              <div
                className="
                  flex
                  items-center
                  gap-3
                  text-green-600
                "
              >
                <FaCheck />

                <span className="font-medium">Pay at Property</span>
              </div>
            )}
          </div>
        </div>

        {/* ================================================= */}
        {/* PRICE SECTION */}
        {/* ================================================= */}

        <div
          className="
            border-t
            border-gray-200

            p-6

            flex
            flex-wrap
            justify-between

            md:justify-between

            xl:justify-center

            xl:border-l
            xl:border-t-0
          "
        >
          {/* -----------------------------------------------
              AVAILABILITY
          ------------------------------------------------ */}

          <div
            className="
              rounded-2xl
              bg-red-50

              p-4

              text-center

              grow
              shrink-0
              basis-full
            "
          >
            <p className="font-semibold text-red-600">
              Only {roomsLeft} room
              {roomsLeft > 1 ? "s" : ""} left
            </p>
          </div>

          {/* -----------------------------------------------
              PRICE
          ------------------------------------------------ */}

          <div className="mt-4 xl:mt-8">
            <p className="text-sm text-gray-500">Per Night</p>

            {/* Current Price */}

            <h2
              className="
                mt-2

                text-4xl
                font-bold

                text-slate-900
              "
            >
              ₹{currentPrice.toLocaleString()}
            </h2>

            {/* Original Price */}

            <p
              className="
                mt-2

                text-lg
                text-gray-400

                line-through
              "
            >
              ₹{originalPrice.toLocaleString()}
            </p>

            {/* Savings */}

            <p
              className="
                mt-2
                font-medium
                text-green-600
              "
            >
              Save ₹{savings.toLocaleString()}
            </p>
          </div>

          {/* =================================================
              ACTION BUTTONS
          ================================================= */}

          <div
            className="
              mt-8

              flex
              flex-col

              gap-4
            "
          >
            {/* View Details */}

            <Link
              to={`/hotels/${hotel.slug}`}
              className="
                flex
                items-center
                justify-center

                rounded-xl

                border
                border-sky-600

                px-3
                py-3

                font-semibold
                text-sky-600

                transition

                hover:bg-sky-50
              "
            >
              View Details
            </Link>

            {/* Book Now */}

            <Link
              to="/booking"
              className="
                rounded-xl

                bg-sky-600

                py-3

                text-center
                font-semibold
                text-white

                transition

                hover:bg-sky-700
              "
            >
              Book Now
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
