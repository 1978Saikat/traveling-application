import { Link } from "react-router-dom";
import { FaHeart, FaLocationDot, FaStar, FaArrowRight } from "react-icons/fa6";

export default function SimilarHotels({ hotels = [] }) {
  if (!hotels.length) return null;

  return (
    <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm md:p-8">
      {/* Heading */}

      <div className="mb-10 flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Similar Hotels</h2>

          <p className="mt-2 text-gray-500">
            You may also like these nearby premium stays.
          </p>
        </div>

        <Link
          to="/search"
          className="hidden items-center gap-2 font-semibold text-sky-600 transition hover:text-sky-700 md:flex"
        >
          View All
          <FaArrowRight />
        </Link>
      </div>

      {/* Cards */}

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-3">
        {hotels.map((hotel) => (
          <article
            key={hotel.id}
            className="
              group
              overflow-hidden
              rounded-3xl
              border
              border-gray-200
              bg-white
              transition
              duration-300
              hover:-translate-y-2
              hover:shadow-xl
            "
          >
            {/* Image */}

            <div className="relative overflow-hidden">
              <img
                src={hotel.image}
                alt={hotel.name}
                className="
                  h-64
                  w-full
                  object-cover
                  transition
                  duration-500
                  group-hover:scale-110
                "
              />

              {/* Wishlist */}

              <button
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
                  backdrop-blur

                  transition

                  hover:bg-white
                "
              >
                <FaHeart className="text-gray-500 transition hover:text-red-500" />
              </button>

              {/* Rating */}

              <div className="absolute bottom-4 left-4 rounded-xl bg-green-600 px-3 py-2 font-bold text-white shadow-lg">
                {hotel.rating}
              </div>
            </div>

            {/* Content */}

            <div className="p-6">
              {/* Stars */}

              <div className="mb-3 flex items-center gap-1">
                {Array.from({ length: hotel.stars }).map((_, index) => (
                  <FaStar key={index} className="text-sm text-yellow-400" />
                ))}
              </div>

              {/* Hotel Name */}

              <h3 className="text-xl font-bold text-slate-900">{hotel.name}</h3>

              {/* Location */}

              <div className="mt-3 flex items-start gap-2 text-gray-500">
                <FaLocationDot className="text-sky-600" />

                <span className="xl:min-h-[48px] leading-[18px]">
                  {hotel.location}
                </span>
              </div>

              {/* Reviews */}

              <p className="mt-3 text-sm text-gray-500">
                {hotel.reviews.toLocaleString()} verified reviews
              </p>

              {/* Price */}

              <div className="mt-6 flex items-end justify-between">
                <div>
                  <p className="text-sm text-gray-400 line-through">
                    ₹{hotel.originalPrice.toLocaleString("en-IN")}
                  </p>

                  <h4 className="text-3xl font-bold text-slate-900">
                    ₹{hotel.price.toLocaleString("en-IN")}
                  </h4>

                  <p className="text-sm text-gray-500">per night</p>
                </div>

                <Link
                  to={`/hotel/${hotel.id}`}
                  className="
                    rounded-xl
                    bg-sky-600
                    px-5
                    py-3
                    font-semibold
                    text-white
                    transition
                    hover:bg-sky-700
                  "
                >
                  View
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Mobile Button */}

      <div className="mt-10 md:hidden">
        <Link
          to="/search"
          className="
            flex
            items-center
            justify-center
            gap-2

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
          View All Hotels
          <FaArrowRight />
        </Link>
      </div>
    </section>
  );
}
