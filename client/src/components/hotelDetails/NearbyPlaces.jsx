import { FaLocationDot, FaRoute, FaMapLocationDot } from "react-icons/fa6";

export default function NearbyPlaces({ nearbyPlaces = [] }) {
  return (
    <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm md:p-8">
      {/* Heading */}

      <div className="mb-10">
        <h2 className="text-3xl font-bold text-slate-900">Nearby Places</h2>

        <p className="mt-2 text-gray-500">
          Explore popular attractions, restaurants, transport hubs, and shopping
          destinations located close to the hotel.
        </p>
      </div>

      {nearbyPlaces.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-300 py-12 text-center">
          <p className="text-gray-500">No nearby places available.</p>
        </div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-1 xl:grid-cols-2">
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
              {/* Category */}

              <div className="mb-6 flex items-center gap-3">
                <div
                  className="
                    flex
                    h-12
                    w-12
                    items-center
                    justify-center
                    rounded-xl
                    bg-sky-100
                    text-sky-600
                  "
                >
                  <FaMapLocationDot />
                </div>

                <h3 className="text-xl font-bold text-slate-900">
                  {category.category}
                </h3>
              </div>

              {/* Places */}

              <div className="space-y-4 grid gap-2 grid-cols-1 lg:grid-cols-2 xl:grid-cols-1 sm:grid-cols-2">
                {category.places.map((place) => (
                  <div
                    key={place.name}
                    className="
                      flex
                      items-center
                      justify-between

                      flex-wrap

                      gap-y-2

                      rounded-2xl
                      bg-white
                      p-4
                      m-0

                      transition
                      duration-300

                      hover:shadow-md
                    "
                  >
                    <div className="flex items-start gap-3">
                      <FaLocationDot className="mt-1 text-sky-600" />

                      <div>
                        <h4 className="font-semibold text-slate-900">
                          {place.name}
                        </h4>

                        <p className="mt-1 text-sm text-gray-500">
                          {place.distance}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-[1_0_100%] items-center gap-2 rounded-full bg-sky-50 px-3 py-2 text-sm font-medium text-sky-700">
                      <FaRoute />

                      {place.travel}
                    </div>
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
