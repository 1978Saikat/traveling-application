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
  // ----------------------------------
  // Pricing
  // ----------------------------------

  const currentPrice = Number(hotel.pricing?.current ?? 0);
  const originalPrice = Number(hotel.pricing?.original ?? currentPrice);

  const savings = Math.max(originalPrice - currentPrice, 0);

  const discount =
    originalPrice > 0 ? Math.round((savings / originalPrice) * 100) : 0;

  // ----------------------------------
  // Location
  // ----------------------------------

  const location = [hotel.location?.city, hotel.location?.state]
    .filter(Boolean)
    .join(", ");

  // ----------------------------------
  // Images
  // ----------------------------------

  const image =
    hotel.thumbnail || hotel.images?.[0] || hotel.gallery?.[0] || "";

  const photoCount = hotel.images?.length ?? hotel.gallery?.length ?? 0;

  // ----------------------------------
  // Rating
  // ----------------------------------

  const rating = Number(hotel.rating?.score ?? hotel.guestRating ?? 0);

  const stars = Number(hotel.rating?.stars ?? hotel.starRating ?? 0);

  const reviews = Number(hotel.rating?.reviews ?? 0);

  // ----------------------------------
  // Availability
  // ----------------------------------

  const roomsLeft = hotel.roomsLeft ?? hotel.availability?.roomsLeft ?? null;

  // ----------------------------------
  // Property Type
  // ----------------------------------

  const propertyType = hotel.type || hotel.category || "Property";

  // ----------------------------------
  // Amenities
  // ----------------------------------

  const amenities = Array.isArray(hotel.amenities)
    ? hotel.amenities.map((item) =>
        typeof item === "string"
          ? item.toLowerCase()
          : item.name?.toLowerCase() || "",
      )
    : [];

  const hasAmenity = (name) => amenities.some((item) => item.includes(name));

  const hasWifi = hasAmenity("wifi") || hasAmenity("wi-fi");

  const hasParking = hasAmenity("parking");

  const hasRestaurant = hasAmenity("restaurant");

  const hasMountainView = hasAmenity("mountain");

  // ----------------------------------
  // Policies
  // ----------------------------------

  const freeCancellation = hotel.policies?.freeCancellation === true;

  const breakfastIncluded = hotel.policies?.breakfastIncluded === true;

  const payAtProperty = hotel.policies?.payAtProperty === true;

  // ----------------------------------
  // Navigation
  // ----------------------------------

  const detailsLink = hotel.slug ? `/hotels/${hotel.slug}` : "/hotels";

  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-lg">
      {/* Property Image */}

      <div className="relative h-56 overflow-hidden sm:h-64">
        {image ? (
          <img
            src={image}
            alt={hotel.name || "Property"}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-slate-100 text-slate-400">
            No Image Available
          </div>
        )}

        {/* Property Type */}

        <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow">
          {propertyType}
        </span>

        {/* Discount */}

        {discount > 0 && (
          <span className="absolute bottom-4 left-4 rounded-lg bg-red-500 px-3 py-1.5 text-xs font-bold text-white">
            {discount}% OFF
          </span>
        )}

        {/* Wishlist */}

        <button
          type="button"
          aria-label="Add to wishlist"
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-600 shadow transition hover:text-red-500"
        >
          <FaHeart />
        </button>

        {/* Photo Count */}

        {photoCount > 0 && (
          <span className="absolute bottom-4 right-4 flex items-center gap-2 rounded-lg bg-black/60 px-3 py-1.5 text-xs font-medium text-white">
            <FaCamera />
            {photoCount} Photos
          </span>
        )}
      </div>

      {/* Property Details */}

      <div className="p-5">
        {/* Name and Location */}

        <div className="mb-3">
          <h3 className="text-xl font-bold text-slate-900 transition group-hover:text-sky-600">
            {hotel.name}
          </h3>

          {location && (
            <p className="mt-2 flex items-center gap-2 text-sm text-slate-500">
              <FaLocationDot className="shrink-0 text-sky-600" />
              {location}
            </p>
          )}
        </div>

        {/* Rating */}

        <div className="mb-4 flex flex-wrap items-center gap-3">
          {stars > 0 && (
            <div className="flex items-center gap-1 text-amber-400">
              {Array.from({ length: Math.min(stars, 5) }).map((_, index) => (
                <FaStar key={index} />
              ))}
            </div>
          )}

          {rating > 0 && (
            <span className="rounded-md bg-green-50 px-2 py-1 text-sm font-semibold text-green-700">
              {rating.toFixed(1)}
            </span>
          )}

          {reviews > 0 && (
            <span className="text-sm text-slate-500">
              {reviews.toLocaleString("en-IN")} Reviews
            </span>
          )}
        </div>

        {/* Amenities */}

        <div className="mb-4 flex flex-wrap gap-3 border-b border-t border-slate-100 py-4">
          {hasWifi && (
            <span className="flex items-center gap-2 text-sm text-slate-600">
              <FaWifi className="text-sky-600" />
              Free WiFi
            </span>
          )}

          {hasParking && (
            <span className="flex items-center gap-2 text-sm text-slate-600">
              <FaCar className="text-sky-600" />
              Parking
            </span>
          )}

          {hasRestaurant && (
            <span className="flex items-center gap-2 text-sm text-slate-600">
              <FaUtensils className="text-sky-600" />
              Restaurant
            </span>
          )}

          {hasMountainView && (
            <span className="flex items-center gap-2 text-sm text-slate-600">
              <FaMountain className="text-sky-600" />
              Mountain View
            </span>
          )}
        </div>

        {/* Policies */}

        <div className="mb-4 flex flex-wrap gap-x-4 gap-y-2">
          {freeCancellation && (
            <span className="flex items-center gap-2 text-xs font-medium text-green-600">
              <FaCheck />
              Free Cancellation
            </span>
          )}

          {breakfastIncluded && (
            <span className="flex items-center gap-2 text-xs font-medium text-green-600">
              <FaCheck />
              Breakfast Included
            </span>
          )}

          {payAtProperty && (
            <span className="flex items-center gap-2 text-xs font-medium text-green-600">
              <FaCheck />
              Pay at Property
            </span>
          )}
        </div>

        {/* Price and Booking */}

        <div className="flex flex-wrap items-end justify-between gap-4 border-t border-slate-100 pt-4">
          <div>
            {roomsLeft !== null && roomsLeft !== undefined && (
              <p className="mb-1 text-xs font-medium text-orange-600">
                {Number(roomsLeft) > 0
                  ? `Only ${roomsLeft} rooms left`
                  : "Availability not confirmed"}
              </p>
            )}

            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold text-slate-900">
                ₹{currentPrice.toLocaleString("en-IN")}
              </span>

              {originalPrice > currentPrice && (
                <span className="text-sm text-slate-400 line-through">
                  ₹{originalPrice.toLocaleString("en-IN")}
                </span>
              )}
            </div>

            <p className="mt-1 text-xs text-slate-500">Per night</p>

            {savings > 0 && (
              <p className="mt-1 text-xs font-medium text-green-600">
                You save ₹{savings.toLocaleString("en-IN")}
              </p>
            )}
          </div>

          <Link
            to={detailsLink}
            className="rounded-lg bg-sky-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-700"
          >
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}
