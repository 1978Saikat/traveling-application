import { Link } from "react-router-dom";
import { FaMapMarkerAlt, FaClock, FaStar } from "react-icons/fa";

export default function StoryCard({ story }) {
  return (
    <div
      className="
        group
        flex
        h-full
        flex-col
        overflow-hidden
        rounded-3xl
        bg-white
        shadow-md
        transition-all
        duration-300
        hover:-translate-y-2
        hover:shadow-2xl
      "
    >
      {/* Cover Image */}
      <div className="overflow-hidden">
        <img
          src={story.coverImage}
          alt={story.title}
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
      <div className="flex flex-1 flex-col p-6">
        {/* Destination */}
        <div className="mb-3 flex items-center gap-2 text-sm text-gray-500">
          <FaMapMarkerAlt className="text-sky-600" />
          <span>{story.destination}</span>
        </div>

        {/* Title */}
        <h3
          className="
            line-clamp-2
            text-2xl
            font-bold
            leading-tight
          "
        >
          {story.title}
        </h3>

        {/* Description */}
        <p
          className="
            mt-4
            line-clamp-3
            text-gray-600
            leading-7
          "
        >
          {story.shortDescription}
        </p>

        {/* Bottom Section */}
        <div className="mt-auto">
          {/* Rating + Duration */}
          <div className="mt-6 flex items-center justify-between">
            <div className="flex items-center gap-1 text-yellow-500">
              <FaStar />
              <span className="font-medium">{story.rating}</span>
            </div>

            <div className="flex items-center gap-2 text-gray-500">
              <FaClock />
              <span>{story.tripDuration}</span>
            </div>
          </div>

          {/* Traveler */}
          <div className="mt-6 flex items-center gap-3">
            <img
              src={story.user.image}
              alt={story.user.name}
              className="h-12 w-12 rounded-full object-cover"
            />

            <div>
              <h4 className="font-semibold">{story.user.name}</h4>

              <p className="text-sm text-gray-500">{story.user.country}</p>
            </div>
          </div>

          {/* Button */}
          <Link
            to={`/traveler-stories/${story.id}`}
            className="
              mt-6
              inline-flex
              items-center
              rounded-full
              bg-sky-600
              px-6
              py-3
              font-semibold
              text-white
              transition
              hover:bg-sky-700
            "
          >
            Read Story →
          </Link>
        </div>
      </div>
    </div>
  );
}
