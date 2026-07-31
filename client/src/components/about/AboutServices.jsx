/* ==========================================================
   AboutServices.jsx

   Purpose:
   --------
   Displays the services offered by TravelMate.

   Displays:
   • Section Heading
   • Introduction
   • Service Cards

   Data Source:
   ------------
   src/data/about.js

   Future Enhancements:
   --------------------
   • Backend Integration
   • Service Details Page
   • Animation
   • Dynamic Icons

========================================================== */

import { aboutServices } from "@/data/about";

export default function AboutServices() {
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
            What We Provide
          </span>

          <h2
            className="
              mt-6

              text-4xl
              font-bold

              text-slate-900
            "
          >
            Everything You Need For A Perfect Journey
          </h2>

          <p
            className="
              mt-6

              text-lg
              leading-8

              text-slate-600
            "
          >
            From comfortable accommodations to reliable transportation,
            TravelMate brings every essential travel service together in one
            trusted platform.
          </p>
        </div>

        {/* ======================================
            Services Grid
        ======================================= */}

        <div
          className="
            mt-16

            grid
            gap-8

            sm:grid-cols-2
            lg:grid-cols-4
          "
        >
          {aboutServices.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.id}
                className="
                  group

                  rounded-3xl

                  border
                  border-slate-200

                  bg-white

                  p-4

                  shadow-sm

                  transition
                  duration-300

                  hover:-translate-y-2
                  hover:border-sky-200
                  hover:shadow-xl
                "
              >
                {/* Icon */}

                <div
                  className="
                    flex
                    h-10
                    w-10
                    items-center
                    justify-center

                    rounded-2xl

                    bg-sky-100

                    text-2xl
                    text-sky-600

                    transition
                    duration-300

                    group-hover:bg-sky-600
                    group-hover:text-white
                  "
                >
                  <Icon />
                </div>

                {/* Title */}

                <h3
                  className="
                    mt-4

                    text-2xl
                    font-semibold

                    text-slate-900
                  "
                >
                  {service.title}
                </h3>

                {/* Description */}

                <p
                  className="
                    mt-0

                    leading-7

                    text-slate-600
                  "
                >
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
