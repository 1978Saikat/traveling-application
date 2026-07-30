import { Link } from "react-router-dom";
import { FaMapMarkerAlt, FaStar } from "react-icons/fa";

export default function DestinationCard({ destination }) {
  return (
    <div
      className="
        group
        overflow-hidden
        rounded-2xl
        bg-white
        shadow-md
        transition-all
        duration-300
        hover:-translate-y-2
        hover:shadow-2xl
      "
    >
      {/* Image */}
      <div className="overflow-hidden">
        <img
          src={destination.image}
          alt={destination.name}
          className="
            h-64
            w-full
            object-cover
            transition-transform
            duration-500
            group-hover:scale-110
          "
        />
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Rating & Duration */}
        <div className="mb-4 flex items-center justify-between">
          <span className="flex items-center gap-1 text-yellow-500">
            <FaStar />
            <span className="font-semibold text-gray-800">
              {destination.rating}
            </span>
          </span>

          <span className="rounded-full bg-slate-100 px-3 py-1 text-sm">
            {destination.duration}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-2xl font-bold text-slate-900">
          {destination.name}
        </h3>

        {/* Country */}
        <div className="mt-2 flex items-center gap-2 text-gray-500">
          <FaMapMarkerAlt className="text-sky-600" />
          <span>{destination.country}</span>
        </div>

        {/* Description */}
        <p className="mt-4 text-sm leading-6 text-gray-600">
          {destination.description}
        </p>

        {/* Footer */}
        <div className="mt-6 flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500">Starting from</p>

            <h4 className="text-2xl font-bold text-sky-600">
              {destination.price}
            </h4>
          </div>

          <Link
            to={`/hotel/${destination.id}`}
            className="
              rounded-lg
              bg-sky-600
              px-5
              py-2.5
              font-medium
              text-white
              transition
              hover:bg-sky-700
            "
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}
