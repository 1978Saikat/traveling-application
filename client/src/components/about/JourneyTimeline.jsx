/* ==========================================================
   JourneyTimeline.jsx

   Purpose:
   --------
   Displays the TravelMate journey timeline.

   Displays:
   • Section Heading
   • Timeline
   • Year
   • Milestone
   • Description

   Data Source:
   ------------
   src/data/about.js

   Future Enhancements:
   --------------------
   • Backend Integration
   • Animated Timeline
   • Icons
   • Achievement Images

========================================================== */

import { journeyTimeline } from "@/data/about";
import journeyBanner from "@/assets/images/about/our-journey.png";

export default function JourneyTimeline() {
  return (
    <section
      className="
            relative

            overflow-hidden

            bg-cover
            bg-center
            bg-no-repeat

            py-20
        "
      style={{
        backgroundImage: `url(${journeyBanner})`,
      }}
    >
      <div
        className="
            absolute
            inset-0

            bg-slate-900/70
        "
      />
      <div
        className="
            relative
            z-10

            mx-auto
            max-w-6xl
            px-6
        "
      >
        {/* ======================================
            Section Header
        ======================================= */}

        <div className="mx-auto mb-20 max-w-3xl text-center">
          <span
            className="
                inline-block

                rounded-full

                bg-white/20

                px-4
                py-2

                text-sm
                font-semibold
                uppercase
                tracking-wider

                text-white

                backdrop-blur-sm
            "
          >
            Our Journey
          </span>

          <h2
            className="
                mt-6

                text-4xl
                font-bold

                text-white
            "
          >
            Growing One Journey At A Time
          </h2>

          <p
            className="
                mt-6

                text-lg
                leading-8

                text-slate-200
            "
          >
            Every milestone reflects our commitment to creating better travel
            experiences for every traveler.
          </p>
        </div>

        {/* ======================================
            Timeline
        ======================================= */}

        <div className="relative mt-20">
          {/* Vertical Line */}

          <div
            className="
              absolute
              left-5
              top-0
              bottom-0

              w-1

              rounded-full

              bg-sky-200

              lg:left-1/2
              lg:-translate-x-1/2
            "
          />

          <div className="space-y-16">
            {journeyTimeline.map((item, index) => (
              <div
                key={item.id}
                className={`
                  relative

                  flex
                  flex-col

                  lg:flex-row
                  lg:items-center

                  ${index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"}
                `}
              >
                {/* Timeline Content */}

                <div className="lg:w-1/2 lg:px-12">
                  <div
                    className="
                      ml-16

                      rounded-3xl

                      border
                      border-slate-200

                      bg-slate-50

                      p-4

                      shadow-sm

                      transition
                      duration-300

                      hover:-translate-y-1
                      hover:shadow-lg

                      lg:ml-0
                    "
                  >
                    {/* Year */}

                    <span
                      className="
                        inline-block

                        rounded-full

                        bg-sky-600

                        px-4
                        py-2

                        text-sm
                        font-semibold

                        text-white
                      "
                    >
                      {item.year}
                    </span>

                    {/* Title */}

                    <h3
                      className="
                        mt-2

                        text-2xl
                        font-bold

                        text-sky-600
                      "
                    >
                      {item.title}
                    </h3>

                    {/* Description */}

                    <p
                      className="
                        mt-0

                        leading-7

                        text-slate-700
                      "
                    >
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Timeline Dot */}

                <div
                  className="
                    absolute

                    left-5
                    top-10

                    flex
                    h-10
                    w-10
                    items-center
                    justify-center

                    rounded-full

                    border-4
                    border-white

                    bg-sky-600

                    shadow-lg

                    lg:left-1/2
                    lg:-translate-x-1/2
                  "
                >
                  <div
                    className="
                      h-3
                      w-3

                      rounded-full

                      bg-white
                    "
                  />
                </div>

                {/* Empty Column */}

                <div className="hidden lg:block lg:w-1/2" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
