import { Link } from "react-router-dom";
import { FaMapMarkerAlt, FaStar } from "react-icons/fa";

import hotelsData from "@/data/hotels";

export default function SimilarHotels({ hotels = [] }) {
  if (!hotels.length) {
    return null;
  }

  /*
  ============================================================
  RESOLVE SIMILAR HOTELS

  similarHotels may contain only lightweight references such as:

  {
    id: 2
  }

  or:

  {
    slug: "royal-palace-hotel"
  }

  The complete hotel information comes from hotels.js.
  ============================================================
  */

  const resolvedHotels = hotels
    .map((similarHotel) => {
      if (!similarHotel) {
        return null;
      }

      // Already a complete hotel object
      if (
        similarHotel.slug &&
        similarHotel.name &&
        (similarHotel.thumbnail || similarHotel.images?.length)
      ) {
        return similarHotel;
      }

      // Resolve by ID
      if (similarHotel.id !== undefined) {
        const foundById = hotelsData.find(
          (hotel) => String(hotel.id) === String(similarHotel.id),
        );

        if (foundById) {
          return foundById;
        }
      }

      // Resolve by slug
      if (similarHotel.slug) {
        const foundBySlug = hotelsData.find(
          (hotel) => hotel.slug === similarHotel.slug,
        );

        if (foundBySlug) {
          return foundBySlug;
        }
      }

      return null;
    })
    .filter(Boolean);

  if (!resolvedHotels.length) {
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
        <h2
          className="
            text-2xl
            font-bold
            text-slate-900
            md:text-3xl
          "
        >
          Similar Hotels
        </h2>

        <p className="mt-2 text-gray-600">You may also like these hotels.</p>
      </div>

      {/* ==================================================
          HOTEL GRID
      ================================================== */}

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {resolvedHotels.map((hotel) => {
          /*
          ----------------------------------------------------
          HOTEL IMAGE

          hotels.js uses:

          hotel.thumbnail
          hotel.images[]

          Prefer thumbnail for listing-style cards.
          Fall back to the first gallery image.
          ----------------------------------------------------
          */

          const image = hotel.thumbnail || hotel.images?.[0];

          /*
          ----------------------------------------------------
          LOCATION
          ----------------------------------------------------
          */

          const location = [hotel.location?.city, hotel.location?.state]
            .filter(Boolean)
            .join(", ");

          return (
            <article
              key={hotel.id}
              className="
                overflow-hidden
                rounded-2xl
                border
                border-gray-200
                bg-white
                transition
                hover:shadow-md
              "
            >
              {/* ==================================================
                  IMAGE
              ================================================== */}

              {image && (
                <img
                  src={image}
                  alt={hotel.name}
                  className="
                    h-52
                    w-full
                    object-cover
                  "
                />
              )}

              {/* ==================================================
                  CONTENT
              ================================================== */}

              <div className="p-5">
                {/* ----------------------------------------------
                    NAME + RATING
                ---------------------------------------------- */}

                <div
                  className="
                    flex
                    items-start
                    justify-between
                    gap-4
                  "
                >
                  <h3
                    className="
                      text-lg
                      font-bold
                      text-slate-900
                    "
                  >
                    {hotel.name}
                  </h3>

                  {hotel.rating?.score !== undefined && (
                    <span
                      className="
                        flex
                        shrink-0
                        items-center
                        gap-1
                        text-sm
                        font-semibold
                        text-yellow-500
                      "
                    >
                      <FaStar />

                      {hotel.rating.score}
                    </span>
                  )}
                </div>

                {/* ----------------------------------------------
                    LOCATION
                ---------------------------------------------- */}

                {location && (
                  <div
                    className="
                      mt-2
                      flex
                      items-center
                      gap-2
                      text-sm
                      text-gray-500
                    "
                  >
                    <FaMapMarkerAlt className="text-sky-600" />

                    <span>{location}</span>
                  </div>
                )}

                {/* ----------------------------------------------
                    DESCRIPTION
                ---------------------------------------------- */}

                {hotel.shortDescription && (
                  <p
                    className="
                      mt-3
                      text-sm
                      leading-6
                      text-gray-600
                    "
                  >
                    {hotel.shortDescription}
                  </p>
                )}

                {/* ----------------------------------------------
                    PRICE
                ---------------------------------------------- */}

                {hotel.pricing?.current !== undefined && (
                  <div className="mt-4">
                    <span className="text-sm text-gray-500">From </span>

                    <span className="font-bold text-slate-900">
                      ₹{hotel.pricing.current.toLocaleString()}
                    </span>

                    <span className="text-sm text-gray-500"> / night</span>
                  </div>
                )}

                {/* ----------------------------------------------
                    VIEW BUTTON

                    IMPORTANT:
                    We use the hotel slug, not the ID.

                    Example:
                    /hotels/the-himalayan-retreat
                ---------------------------------------------- */}

                <div className="mt-5">
                  <Link
                    to={`/hotels/${hotel.slug}`}
                    className="
                      inline-flex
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
          );
        })}
      </div>
    </section>
  );
}
