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

export default function HotelCard({ hotel }) {
  return (
    <article
      className="
        overflow-hidden
        rounded-3xl
        border
        border-gray-200
        bg-white
        shadow-sm
        transition-all
        duration-300
        hover:-translate-y-1
        hover:shadow-xl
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
        {/* IMAGE */}
        {/* ================================================= */}

        <div className="relative">
          <img
            src={hotel.image}
            alt={hotel.name}
            className="
              h-52
              w-full
              object-cover

              md:h-56

              xl:h-full
            "
          />

          {/* Property Type */}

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

          {/* Wishlist */}

          <button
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

          {/* Photos */}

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
            <FaCamera />+{hotel.photos} Photos
          </div>
        </div>

        {/* ================================================= */}
        {/* DETAILS */}
        {/* ================================================= */}

        <div
          className="
            flex
            flex-col

            p-6

            md:p-8
          "
        >
          {/* Hotel Name */}

          <h2
            className="
              text-3xl
              font-bold
              text-slate-900
            "
          >
            {hotel.name}
          </h2>

          <div
            className="
            flex
            flex-wrap
            justify-between
            items-baseline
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

              {hotel.location}
            </div>

            {/* Stars */}

            <div
              className="
              mt-4

              flex
              items-center
              gap-1
            "
            >
              {Array.from({
                length: hotel.stars,
              }).map((_, index) => (
                <FaStar key={index} className="text-yellow-400" />
              ))}
            </div>

            {/* Rating */}

            <div
              className="
              mt-6

              flex
              flex-wrap
              items-center
              gap-4
            "
            >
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
                {hotel.rating}
              </div>

              <div>
                <p className="text-lg font-semibold">Excellent</p>

                <p className="text-gray-500">{hotel.reviews} Reviews</p>
              </div>
            </div>
          </div>

          {/* Amenities */}

          <div
            className="
              mt-8

              flex
              flex-wrap
              gap-3
            "
          >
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

          {/* ================================================= */}
          {/* BOOKING BENEFITS */}
          {/* ================================================= */}

          <div className="mt-8 flex flex-wrap gap-6">
            {hotel.freeCancellation && (
              <div className="flex items-center gap-3 text-green-600">
                <FaCheck />
                <span className="font-medium">Free Cancellation</span>
              </div>
            )}

            {hotel.breakfastIncluded && (
              <div className="flex items-center gap-3 text-green-600">
                <FaCheck />
                <span className="font-medium">Breakfast Included</span>
              </div>
            )}

            {hotel.payAtProperty && (
              <div className="flex items-center gap-3 text-green-600">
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
          {/* Availability */}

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
              Only {hotel.availability} room
              {hotel.availability > 1 ? "s" : ""} left
            </p>
          </div>

          {/* Price */}

          <div className="mt-4 xl:mt-8">
            <p className="text-sm text-gray-500">Per Night</p>

            <h2
              className="
                mt-2

                text-4xl
                font-bold

                text-slate-900
              "
            >
              ₹{hotel.price.toLocaleString()}
            </h2>

            <p
              className="
                mt-2

                text-lg
                text-gray-400

                line-through
              "
            >
              ₹{hotel.originalPrice.toLocaleString()}
            </p>

            <p className="mt-2 text-green-600 font-medium">
              Save ₹{(hotel.originalPrice - hotel.price).toLocaleString()}
            </p>
          </div>

          {/* Buttons */}

          <div
            className="
              mt-8

              flex
              flex-col

              gap-4
            "
          >
            <Link
              to={`/hotel/${hotel.id}`}
              className="
                flex
                items-center
                justify-center

                rounded-xl

                border
                border-sky-600

                py-3
                px-3

                font-semibold
                text-sky-600

                transition

                hover:bg-sky-50
              "
            >
              View Details
            </Link>

            <Link
              to={`/hotel/${hotel.id}`}
              className="
                rounded-xl

                bg-sky-600

                py-3

                font-semibold
                text-white
                text-center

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