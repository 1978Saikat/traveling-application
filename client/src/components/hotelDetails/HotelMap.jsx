import {
  FaLocationDot,
  FaMapLocationDot,
  FaRoute,
  FaArrowUpRightFromSquare,
} from "react-icons/fa6";

/*
============================================================
HotelMap.jsx

PURPOSE
------------------------------------------------------------
Displays the selected hotel's location, Google Map, address,
and nearby landmarks.

DATA SOURCE
------------------------------------------------------------
The hotel object comes from:

    src/data/hotels.js

The component receives the complete selected hotel:

    <HotelMap hotel={hotel} />

The map information is then read from:

    hotel.map

EXPECTED DATA STRUCTURE
------------------------------------------------------------

map: {
  hotelName: "The Himalayan Retreat",

  address: "Mall Road, Darjeeling...",

  latitude: 27.041,

  longitude: 88.266,

  googleMapUrl: "https://maps.google.com/",

  nearby: [
    {
      title: "Mall Road",
      distance: "350 m",
      time: "5 min walk",
    },
  ],
}

IMPORTANT
------------------------------------------------------------
We do NOT maintain a separate map data file.

The selected hotel remains the single source of truth.
============================================================
*/

export default function HotelMap({ hotel }) {
  /*
  ==========================================================
  SAFETY CHECK
  ----------------------------------------------------------
  If the hotel object does not exist, there is nothing
  for this component to display.
  ==========================================================
  */

  if (!hotel) return null;

  /*
  ==========================================================
  MAP DATA
  ----------------------------------------------------------
  Read the map object from the selected hotel.

  If the hotel does not contain map information, we do not
  render the map section.
  ==========================================================
  */

  const map = hotel.map;

  if (!map) return null;

  /*
  ==========================================================
  NEARBY LANDMARKS
  ----------------------------------------------------------
  Use an empty array as the fallback so .map() is always
  safe even if nearby data is not available.
  ==========================================================
  */

  const nearbyPlaces = map.nearby ?? [];

  /*
  ==========================================================
  GOOGLE MAP EMBED URL
  ----------------------------------------------------------
  The latitude and longitude come directly from the selected
  hotel's map data.

  Example:

  https://maps.google.com/maps?q=27.041,88.266&z=15&output=embed

  This allows the map to automatically change when the user
  opens another hotel.
  ==========================================================
  */

  const hasCoordinates =
    typeof map.latitude === "number" && typeof map.longitude === "number";

  const embedMap = hasCoordinates
    ? `https://maps.google.com/maps?q=${map.latitude},${map.longitude}&z=15&output=embed`
    : null;

  /*
  ==========================================================
  HOTEL NAME
  ----------------------------------------------------------
  Prefer the main hotel.name because it is the primary
  source for the selected hotel.

  map.hotelName is kept as a fallback because it exists in
  our current data structure.
  ==========================================================
  */

  const hotelName = hotel.name || map.hotelName || "Hotel Location";

  /*
  ==========================================================
  GOOGLE MAP LINK
  ----------------------------------------------------------
  Use the hotel's configured Google Maps URL.

  If no URL is available, the button will not be displayed.
  ==========================================================
  */

  const googleMapUrl = map.googleMapUrl || null;

  return (
    <section>
      {/* ==================================================
          SECTION HEADING
      ================================================== */}

      <div className="mb-10">
        <h2 className="text-3xl font-bold text-slate-900">Location</h2>

        <p className="mt-2 text-gray-500">
          Find the hotel easily and explore nearby attractions.
        </p>
      </div>

      {/* ==================================================
          MAIN LOCATION LAYOUT

          Desktop:
          -----------------------------------------------
          Left  : Google Map
          Right : Address + Nearby Landmarks

          Mobile:
          -----------------------------------------------
          Map
          Address
          Nearby Landmarks
      ================================================== */}

      <div
        className="
          grid
          gap-8

          lg:grid-cols-[minmax(0,1fr)_420px]
        "
      >
        {/* =================================================
            GOOGLE MAP
        ================================================= */}

        <div
          className="
            overflow-hidden
            rounded-3xl
            border
            border-gray-200
            bg-slate-50
          "
        >
          {embedMap ? (
            <iframe
              title={`${hotelName} location map`}
              src={embedMap}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              className="
                h-[300px]
                w-full

                md:h-[400px]

                lg:h-full
                lg:min-h-[500px]
              "
            />
          ) : (
            /*
            --------------------------------------------------
            EMPTY MAP STATE
            --------------------------------------------------
            Displayed if latitude/longitude are unavailable.
            */

            <div
              className="
                flex
                min-h-[300px]
                items-center
                justify-center

                p-6

                text-center

                md:min-h-[400px]
              "
            >
              <div>
                <FaMapLocationDot className="mx-auto text-4xl text-sky-600" />

                <p className="mt-4 font-semibold text-slate-900">
                  Map location unavailable
                </p>

                <p className="mt-2 text-sm text-gray-500">
                  Location coordinates are not available for this property.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* =================================================
            RIGHT INFORMATION PANEL
        ================================================= */}

        <div className="space-y-6">
          {/* ===============================================
              HOTEL ADDRESS
          =============================================== */}

          <div
            className="
              rounded-3xl
              bg-slate-50
              p-6
            "
          >
            <div className="flex items-start gap-4">
              {/* Location Icon */}

              <div
                className="
                  flex
                  h-12
                  w-12
                  shrink-0
                  items-center
                  justify-center

                  rounded-xl

                  bg-sky-100
                  text-sky-600
                "
              >
                <FaLocationDot />
              </div>

              {/* Hotel Location Information */}

              <div>
                <h3 className="text-xl font-bold text-slate-900">
                  {hotelName}
                </h3>

                {map.address && (
                  <p className="mt-3 leading-7 text-gray-600">{map.address}</p>
                )}
              </div>
            </div>

            {/* =============================================
                OPEN GOOGLE MAPS BUTTON

                Only display this button when a valid
                Google Maps URL exists.
            ============================================= */}

            {googleMapUrl && (
              <a
                href={googleMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  mt-6
                  inline-flex
                  items-center
                  gap-2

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
                <FaArrowUpRightFromSquare />
                Open in Google Maps
              </a>
            )}
          </div>

          {/* ===============================================
              NEARBY LANDMARKS
          =============================================== */}

          <div
            className="
              rounded-3xl
              border
              border-gray-200
              p-6
            "
          >
            {/* Nearby Heading */}

            <div className="mb-6 flex items-center gap-3">
              <FaMapLocationDot className="text-xl text-sky-600" />

              <h3 className="text-xl font-bold text-slate-900">
                Nearby Landmarks
              </h3>
            </div>

            {/* =============================================
                NO NEARBY DATA
            ============================================= */}

            {nearbyPlaces.length === 0 ? (
              <div
                className="
                  rounded-2xl
                  border
                  border-dashed
                  border-gray-300

                  p-6

                  text-center
                "
              >
                <p className="text-sm text-gray-500">
                  No nearby landmark information available.
                </p>
              </div>
            ) : (
              /* ===========================================
                 NEARBY LANDMARK LIST
              =========================================== */

              <div
                className="
                  grid
                  grid-cols-1
                  gap-3

                  md:grid-cols-2

                  lg:grid-cols-1
                "
              >
                {nearbyPlaces.map((item) => (
                  <div
                    key={item.title}
                    className="
                      flex
                      items-center
                      justify-between
                      gap-3

                      rounded-2xl

                      bg-slate-50

                      p-4

                      transition

                      hover:bg-sky-50
                    "
                  >
                    {/* ==================================
                        LANDMARK INFORMATION
                    ================================== */}

                    <div className="min-w-0">
                      <h4
                        className="
                          truncate
                          font-semibold
                          text-slate-900
                        "
                      >
                        {item.title}
                      </h4>

                      {item.distance && (
                        <p className="mt-1 text-sm text-gray-500">
                          {item.distance}
                        </p>
                      )}
                    </div>

                    {/* ==================================
                        TRAVEL TIME
                    ================================== */}

                    {item.time && (
                      <div
                        className="
                          flex
                          shrink-0
                          items-center
                          gap-2

                          rounded-full

                          bg-white

                          px-3
                          py-2

                          text-xs
                          font-medium
                          text-sky-700

                          shadow-sm
                        "
                      >
                        <FaRoute />

                        <span>{item.time}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
