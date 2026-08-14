import { FaLocationDot, FaRoute, FaMapLocationDot } from "react-icons/fa6";

/*
============================================================
NearbyPlaces.jsx

Purpose:
--------
Displays places located near the selected hotel.

Data Source:
------------
The selected hotel comes from:

    src/data/hotels.js

The component reads:

    hotel.nearbyPlaces

Expected structure:

nearbyPlaces: [
  {
    category: "Tourist Attractions",

    places: [
      {
        name: "Tiger Hill",
        distance: "7.5 km",
        travel: "20 min drive",
      },
    ],
  },
]

This keeps the hotel data in one place and avoids maintaining
a separate nearbyPlaces data source.
============================================================
*/

export default function NearbyPlaces({ hotel }) {
  /*
  ==========================================================
  SAFETY CHECK
  ----------------------------------------------------------
  If the hotel object does not exist, there is nothing
  to display.
  ==========================================================
  */

  if (!hotel) return null;

  /*
  ==========================================================
  NEARBY PLACES DATA
  ----------------------------------------------------------
  Read nearbyPlaces directly from the selected hotel.

  Using ?? [] ensures that .map() will never fail if
  nearbyPlaces is missing from the hotel data.
  ==========================================================
  */

  const nearbyPlaces = hotel.nearbyPlaces ?? [];

  return (
    <section>
      {/* ==================================================
          SECTION HEADING
      ================================================== */}

      <div className="mb-10">
        <h2 className="text-3xl font-bold text-slate-900">Nearby Places</h2>

        <p className="mt-2 text-gray-500">
          Explore popular attractions, restaurants, transport hubs, and shopping
          destinations located close to the hotel.
        </p>
      </div>

      {/* ==================================================
          EMPTY STATE
          --------------------------------------------------
          Display this message when the selected hotel does
          not have nearby place information.
      ================================================== */}

      {nearbyPlaces.length === 0 ? (
        <div
          className="
            rounded-2xl
            border
            border-dashed
            border-gray-300

            py-12

            text-center
          "
        >
          <p className="text-gray-500">No nearby places available.</p>
        </div>
      ) : (
        /* ==================================================
           CATEGORY LIST
           --------------------------------------------------
           Each category contains multiple nearby places.

           Example categories:
           - Tourist Attractions
           - Restaurants & Cafés
           - Transport
           - Shopping
        ================================================== */

        <div
          className="
            grid
            gap-8

            lg:grid-cols-1
            xl:grid-cols-2
          "
        >
          {nearbyPlaces.map((category) => (
            <div
              key={category.category}
              className="
                rounded-3xl
                border
                border-gray-200
                bg-slate-50
                p-6
              "
            >
              {/* ==========================================
                  CATEGORY HEADER
                  ========================================== */}

              <div className="mb-6 flex items-center gap-3">
                {/* Category Icon */}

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
                  <FaMapLocationDot />
                </div>

                {/* Category Name */}

                <h3 className="text-xl font-bold text-slate-900">
                  {category.category}
                </h3>
              </div>

              {/* ==========================================
                  PLACES INSIDE CATEGORY
                  ========================================== */}

              <div
                className="
                  grid
                  grid-cols-1
                  gap-4

                  sm:grid-cols-2

                  lg:grid-cols-2

                  xl:grid-cols-1
                "
              >
                {category.places?.map((place) => (
                  <div
                    key={place.name}
                    className="
                      flex
                      flex-wrap
                      items-center
                      justify-between

                      gap-y-3

                      rounded-2xl
                      bg-white
                      p-4

                      transition
                      duration-300

                      hover:shadow-md
                    "
                  >
                    {/* ====================================
                        PLACE INFORMATION
                    ==================================== */}

                    <div className="flex items-start gap-3">
                      {/* Location Icon */}

                      <FaLocationDot className="mt-1 shrink-0 text-sky-600" />

                      <div>
                        {/* Place Name */}

                        <h4 className="font-semibold text-slate-900">
                          {place.name}
                        </h4>

                        {/* Distance From Hotel */}

                        {place.distance && (
                          <p className="mt-1 text-sm text-gray-500">
                            {place.distance}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* ====================================
                        TRAVEL INFORMATION
                        ------------------------------------
                        Example:
                        "20 min drive"
                        "8 min walk"
                    ==================================== */}

                    {place.travel && (
                      <div
                        className="
                          flex
                          flex-[1_0_100%]
                          items-center
                          gap-2

                          rounded-full

                          bg-sky-50

                          px-3
                          py-2

                          text-sm
                          font-medium
                          text-sky-700
                        "
                      >
                        <FaRoute />

                        <span>{place.travel}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
