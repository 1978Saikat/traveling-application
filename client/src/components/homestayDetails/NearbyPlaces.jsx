import { FaLocationDot, FaArrowRight } from "react-icons/fa6";

/* ==========================================================
   NearbyPlaces

   Displays nearby attractions and places around the
   current homestay.

   Data comes from:
   homestay.nearbyPlaces

   Backend ready:
   This component only consumes props, so the data source
   can later change from homestays.js to an API without
   changing this component.
========================================================== */

export default function NearbyPlaces({ nearbyPlaces = [] }) {
  /* ========================================================
     EMPTY STATE
  ======================================================== */

  if (!nearbyPlaces.length) {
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
      {/* ====================================================
          HEADER
      ==================================================== */}

      <div className="mb-8">
        <span
          className="
            inline-flex
            items-center
            rounded-full
            bg-emerald-50
            px-4
            py-2
            text-sm
            font-semibold
            text-emerald-700
          "
        >
          Explore the Area
        </span>

        <h2
          className="
            mt-4
            text-2xl
            font-bold
            text-slate-900
            md:text-3xl
          "
        >
          Nearby Places
        </h2>

        <p
          className="
            mt-3
            max-w-2xl
            leading-7
            text-slate-600
          "
        >
          Discover popular attractions, landmarks and useful places located near
          this homestay.
        </p>
      </div>

      {/* ====================================================
          PLACES GRID
      ==================================================== */}

      <div
        className="
          grid
          gap-5
          sm:grid-cols-2
        "
      >
        {nearbyPlaces.map((place, index) => {
          /*
           * Support both common data shapes:
           *
           * {
           *   name,
           *   distance,
           *   type
           * }
           *
           * and simple strings.
           */

          const isObject = typeof place === "object" && place !== null;

          const name = isObject ? place.name : String(place);

          const distance = isObject ? place.distance : null;

          const type = isObject ? place.type : null;

          return (
            <article
              key={`${name}-${index}`}
              className="
                group
                rounded-2xl
                border
                border-slate-200
                bg-slate-50
                p-5
                transition-all
                duration-300
                hover:-translate-y-1
                hover:border-emerald-200
                hover:bg-white
                hover:shadow-md
              "
            >
              {/* --------------------------------------------
                  ICON
              -------------------------------------------- */}

              <div
                className="
                  flex
                  items-start
                  justify-between
                  gap-4
                "
              >
                <div
                  className="
                    flex
                    h-11
                    w-11
                    shrink-0
                    items-center
                    justify-center
                    rounded-xl
                    bg-emerald-100
                    text-emerald-700
                  "
                >
                  <FaLocationDot />
                </div>

                {distance && (
                  <span
                    className="
                      rounded-full
                      bg-white
                      px-3
                      py-1
                      text-xs
                      font-semibold
                      text-slate-600
                    "
                  >
                    {distance}
                  </span>
                )}
              </div>

              {/* --------------------------------------------
                  PLACE INFORMATION
              -------------------------------------------- */}

              <div className="mt-5">
                <h3
                  className="
                    text-lg
                    font-bold
                    text-slate-900
                  "
                >
                  {name}
                </h3>

                {type && (
                  <p
                    className="
                      mt-1
                      text-sm
                      font-medium
                      text-emerald-700
                    "
                  >
                    {type}
                  </p>
                )}
              </div>

              {/* --------------------------------------------
                  OPTIONAL DESCRIPTION
              -------------------------------------------- */}

              {isObject && place.description && (
                <p
                  className="
                    mt-3
                    text-sm
                    leading-6
                    text-slate-600
                  "
                >
                  {place.description}
                </p>
              )}

              {/* --------------------------------------------
                  OPTIONAL LINK
              -------------------------------------------- */}

              {isObject && place.url && (
                <a
                  href={place.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    mt-4
                    inline-flex
                    items-center
                    gap-2
                    text-sm
                    font-semibold
                    text-emerald-700
                    transition
                    hover:text-emerald-800
                  "
                >
                  Explore
                  <FaArrowRight
                    className="
                      transition-transform
                      duration-200
                      group-hover:translate-x-1
                    "
                  />
                </a>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
