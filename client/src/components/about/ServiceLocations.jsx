/* ==========================================================
   ServiceLocations.jsx

   Purpose:
   --------
   Displays the destinations where TravelMate
   currently provides services.

   Displays:
   • Section Heading
   • Destination Cards
   • Location Image
   • Location Name

   Data Source:
   ------------
   src/data/about.js

   Future Enhancements:
   --------------------
   • Backend Integration
   • Destination Details Page
   • Search Locations
   • Interactive Map
   • Dynamic Service Count

========================================================== */

import { FaLocationDot } from "react-icons/fa6";

import { serviceLocations } from "@/data/about";

export default function ServiceLocations() {
  return (
    <section className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-6">
        {/* ======================================
            Section Header
        ======================================= */}

        <div className="mx-auto max-w-3xl text-center">
          <span
            className="
              inline-block

              rounded-full

              bg-sky-100

              px-4
              py-2

              text-sm
              font-semibold
              uppercase
              tracking-wider

              text-sky-700
            "
          >
            Service Locations
          </span>

          <h2
            className="
              mt-6

              text-4xl
              font-bold

              text-slate-900
            "
          >
            Explore Our Destinations
          </h2>

          <p
            className="
              mt-6

              text-lg
              leading-8

              text-slate-600
            "
          >
            We are continuously expanding our network to bring you the best
            hotels, homestays and travel experiences across beautiful
            destinations.
          </p>
        </div>

        {/* ======================================
            Location Grid
        ======================================= */}

        <div
          className="
            mt-16

            grid
            gap-8

            sm:grid-cols-2
            lg:grid-cols-3
          "
        >
          {serviceLocations.map((location) => (
            <div
              key={location.id}
              className="
                group

                overflow-hidden

                rounded-3xl

                bg-white

                shadow-sm

                transition
                duration-300

                hover:-translate-y-2
                hover:shadow-xl
              "
            >
              {/* ======================================
                  Image
              ======================================= */}

              <div
                className="
                  overflow-hidden
                  h-64
                "
              >
                <img
                  src={location.image}
                  alt={location.name}
                  className="
                    h-full
                    w-full

                    object-cover

                    transition
                    duration-500

                    group-hover:scale-110
                  "
                />
              </div>

              {/* ======================================
                  Card Content
              ======================================= */}

              <div className="p-6">
                <div className="flex items-center gap-3">
                  <FaLocationDot
                    className="
                      text-lg
                      text-sky-600
                    "
                  />

                  <h3
                    className="
                      text-xl
                      font-semibold

                      text-slate-900
                    "
                  >
                    {location.name}
                  </h3>
                </div>

                <p
                  className="
                    mt-4

                    leading-7

                    text-slate-600
                  "
                >
                  Discover comfortable stays, trusted local services, and
                  unforgettable travel experiences in{" "}
                  <span className="font-semibold">{location.name}</span>.
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
