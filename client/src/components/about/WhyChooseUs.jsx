/* ==========================================================
   WhyChooseUs.jsx

   Purpose:
   --------
   Displays the reasons why travelers choose TravelMate.

   Displays:
   • Section Heading
   • Feature Cards

   Data Source:
   ------------
   src/data/about.js

   Future Enhancements:
   --------------------
   • Backend Integration
   • Animated Statistics
   • Customer Testimonials
   • Dynamic Feature Ordering

========================================================== */

import { whyChooseUs } from "@/data/about";

export default function WhyChooseUs() {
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
            Why Choose Us
          </span>

          <h2
            className="
              mt-6

              text-4xl
              font-bold

              text-slate-900
            "
          >
            Travel Smarter With TravelMate
          </h2>

          <p
            className="
              mt-6

              text-lg
              leading-8

              text-slate-600
            "
          >
            We combine trusted accommodations, reliable services, and excellent
            customer support to make every journey comfortable and memorable.
          </p>
        </div>

        {/* ======================================
            Feature Grid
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
          {whyChooseUs.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.id}
                className="
                  group

                  rounded-3xl

                  border
                  border-slate-200

                  bg-white

                  p-4

                  flex
                  flex-wrap
                  gap-y-2

                  text-center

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
                    mr-4
                    flex
                    h-12
                    w-12

                    items-center
                    justify-center

                    rounded-full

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

                    text-1xl
                    font-semibold

                    text-slate-900
                  "
                >
                  {feature.title}
                </h3>

                {/* Description */}

                <p
                  className="
                    mt-0

                    leading-6

                    text-slate-600

                    flex-[0_0_100%]
                  "
                >
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
