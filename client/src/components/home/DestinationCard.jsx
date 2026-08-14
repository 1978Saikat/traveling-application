import { Link } from "react-router-dom";
import { FaMapMarkerAlt, FaStar, FaArrowRight } from "react-icons/fa";

export default function DestinationCard({ destination }) {
  if (!destination) {
    return null;
  }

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

      <div className="relative h-64 overflow-hidden">
        <img
          src={destination.thumbnail}
          alt={`${destination.name} destination`}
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
      </div>

      {/* ==================================================
          CONTENT
      ================================================== */}

      <div className="p-6">
        {/* ================================================
            Rating + Duration
        ================================================ */}

        <div className="mb-4 flex items-center justify-between">
          <span className="flex items-center gap-1 text-yellow-500">
            <FaStar />

            <span className="font-semibold text-gray-800">
              {destination.rating}
            </span>
          </span>

          <span
            className="
              rounded-full
              bg-slate-100
              px-3
              py-1
              text-sm
              text-slate-700
            "
          >
            {destination.duration}
          </span>
        </div>

        {/* ================================================
            Destination Name
        ================================================ */}

        <h3
          className="
            text-2xl
            font-bold
            text-slate-900
          "
        >
          {destination.name}
        </h3>

        {/* ================================================
            Country
        ================================================ */}

        <div
          className="
            mt-2
            flex
            items-center
            gap-2
            text-gray-500
          "
        >
          <FaMapMarkerAlt className="text-sky-600" />

          <span>{destination.country}</span>
        </div>

        {/* ================================================
            Description
        ================================================ */}

        <p
          className="
            mt-4
            text-sm
            leading-6
            text-gray-600
          "
        >
          {destination.description}
        </p>

        {/* ================================================
            FOOTER
        ================================================ */}

        <div
          className="
            mt-6
            flex
            flex-wrap
            items-center
            justify-between
            gap-4
          "
        >
          {/* Price */}

          <div>
            <p className="text-sm text-gray-500">Starting from</p>

            <h4
              className="
                text-2xl
                font-bold
                text-sky-600
              "
            >
              {destination.price}
            </h4>
          </div>

          {/* Details Link */}

          <Link
            to={`/destinations/${destination.slug}`}
            className="
              inline-flex
              items-center
              justify-center
              gap-2

              w-full

              rounded-lg

              bg-sky-600

              px-5
              py-2.5

              font-medium

              text-white

              transition
              duration-300

              hover:bg-sky-700
              hover:shadow-md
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
