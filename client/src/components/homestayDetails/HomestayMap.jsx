import {
  FaLocationDot,
  FaMapLocationDot,
  FaRoute,
  FaArrowUpRightFromSquare,
} from "react-icons/fa6";

/* ==========================================================
   HOMESTAY MAP

   Displays the location of the current homestay.

   Expected usage:

   <HomestayMap map={homestay.map} />

   Current map data structure:

   {
     hotelName,
     address,
     latitude,
     longitude,
     googleMapUrl,
     nearby: []
   }

   This component is presentational only.

   It does not fetch map data or call an API.
========================================================== */

export default function HomestayMap({ map }) {
  /* ========================================================
     SAFETY CHECK
  ======================================================== */

  if (!map) {
    return null;
  }

  const {
    hotelName,
    address,
    latitude,
    longitude,
    googleMapUrl,
    nearby = [],
  } = map;

  /* ========================================================
     GOOGLE MAP URL

     If googleMapUrl is available, use it.

     Otherwise create a Google Maps search URL from
     latitude and longitude.
  ======================================================== */

  const fallbackMapUrl =
    latitude != null && longitude != null
      ? `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`
      : null;

  const mapUrl = googleMapUrl || fallbackMapUrl;

  /* ========================================================
     EMBED URL

     We use the coordinates for the iframe so the map
     points to the actual property location.

     No API key is required for this simple Google Maps
     embed URL.
  ======================================================== */

  const embedUrl =
    latitude != null && longitude != null
      ? `https://www.google.com/maps?q=${latitude},${longitude}&output=embed`
      : null;

  return (
    <section
      className="
        overflow-hidden
        rounded-3xl
        border
        border-slate-200
        bg-white
        shadow-sm
      "
    >
      {/* ==================================================
          HEADER
      ================================================== */}

      <div className="p-6 sm:p-8">
        <span
          className="
            inline-flex
            items-center
            gap-2
            rounded-full
            bg-emerald-50
            px-4
            py-2
            text-sm
            font-semibold
            text-emerald-700
          "
        >
          <FaMapLocationDot />
          Location
        </span>

        <h2
          className="
            mt-4
            text-2xl
            font-bold
            text-slate-900
            sm:text-3xl
          "
        >
          Where You'll Stay
        </h2>

        {hotelName && (
          <p
            className="
              mt-3
              text-base
              font-semibold
              text-slate-800
            "
          >
            {hotelName}
          </p>
        )}

        {address && (
          <div
            className="
              mt-2
              flex
              items-start
              gap-2
              text-sm
              leading-6
              text-slate-600
            "
          >
            <FaLocationDot
              className="
                mt-1
                shrink-0
                text-emerald-600
              "
            />

            <span>{address}</span>
          </div>
        )}
      </div>

      {/* ==================================================
          MAP
      ================================================== */}

      {embedUrl ? (
        <div
          className="
            relative
            h-[320px]
            w-full
            bg-slate-100
            sm:h-[400px]
          "
        >
          <iframe
            title={`${hotelName || "Homestay"} location`}
            src={embedUrl}
            className="
              h-full
              w-full
              border-0
            "
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />

          {/* Coordinates */}

          {latitude != null && longitude != null && (
            <div
              className="
                absolute
                bottom-4
                left-4
                rounded-xl
                bg-white/95
                px-4
                py-2
                text-xs
                font-medium
                text-slate-600
                shadow-md
                backdrop-blur-sm
              "
            >
              {Number(latitude).toFixed(4)}, {Number(longitude).toFixed(4)}
            </div>
          )}
        </div>
      ) : (
        <div
          className="
            flex
            h-64
            items-center
            justify-center
            bg-slate-100
            px-6
            text-center
            sm:h-80
          "
        >
          <div>
            <FaMapLocationDot
              className="
                mx-auto
                text-4xl
                text-slate-400
              "
            />

            <p
              className="
                mt-3
                font-semibold
                text-slate-700
              "
            >
              Map location unavailable
            </p>

            <p
              className="
                mt-1
                text-sm
                text-slate-500
              "
            >
              Location coordinates have not been provided.
            </p>
          </div>
        </div>
      )}

      {/* ==================================================
          MAP ACTION
      ================================================== */}

      {mapUrl && (
        <div
          className="
            border-t
            border-slate-200
            px-6
            py-5
            sm:px-8
          "
        >
          <a
            href={mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="
              inline-flex
              items-center
              gap-2
              rounded-xl
              bg-emerald-600
              px-5
              py-3
              text-sm
              font-semibold
              text-white
              transition
              duration-300
              hover:bg-emerald-700
              hover:shadow-md
            "
          >
            <FaRoute />
            Open in Google Maps
            <FaArrowUpRightFromSquare className="text-xs" />
          </a>
        </div>
      )}

      {/* ==================================================
          NEARBY PLACES
      ================================================== */}

      {Array.isArray(nearby) && nearby.length > 0 && (
        <div
          className="
            border-t
            border-slate-200
            p-6
            sm:p-8
          "
        >
          <div>
            <h3
              className="
                text-xl
                font-bold
                text-slate-900
              "
            >
              What's Nearby?
            </h3>

            <p
              className="
                mt-2
                text-sm
                text-slate-500
              "
            >
              Popular places and attractions around the homestay.
            </p>
          </div>

          <div
            className="
              mt-6
              grid
              gap-4
              sm:grid-cols-2
            "
          >
            {nearby.map((place, index) => (
              <div
                key={`${place.title || "place"}-${index}`}
                className="
                  flex
                  items-center
                  justify-between
                  gap-4
                  rounded-2xl
                  bg-slate-50
                  p-4
                "
              >
                {/* Place */}

                <div
                  className="
                    flex
                    min-w-0
                    items-center
                    gap-3
                  "
                >
                  <div
                    className="
                      flex
                      h-10
                      w-10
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

                  <div className="min-w-0">
                    <p
                      className="
                        truncate
                        font-semibold
                        text-slate-800
                      "
                    >
                      {place.title}
                    </p>

                    {place.time && (
                      <p
                        className="
                          mt-1
                          text-xs
                          text-slate-500
                        "
                      >
                        {place.time}
                      </p>
                    )}
                  </div>
                </div>

                {/* Distance */}

                {place.distance && (
                  <span
                    className="
                      shrink-0
                      rounded-full
                      bg-white
                      px-3
                      py-1
                      text-xs
                      font-semibold
                      text-slate-600
                    "
                  >
                    {place.distance}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
