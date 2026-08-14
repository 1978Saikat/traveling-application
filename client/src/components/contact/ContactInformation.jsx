/* ==========================================================
   ContactInformation.jsx

   Purpose:
   --------
   Displays TravelMate's contact information.

   Features:
   ---------
   • Office Address
   • Phone Number
   • Email Address

   Data Source:
   ------------
   src/data/contact.js

========================================================== */

import { contactInformation } from "@/data/contact";

export default function ContactInformation() {
  return (
    <section
      className="
        rounded-3xl

        border
        border-slate-200

        bg-white

        p-6
        md:p-8

        shadow-sm
      "
    >
      {/* ======================================
          Section Heading
      ======================================= */}

      <div>
        <h2
          className="
            text-2xl
            font-bold

            text-slate-900
          "
        >
          Contact Information
        </h2>

        <p
          className="
            mt-2

            text-slate-600
          "
        >
          Reach out to us through any of the following channels.
        </p>
      </div>

      {/* ======================================
          Contact Cards
      ======================================= */}

      <div className="mt-8 space-y-6">
        {contactInformation.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.id}
              className="
                flex
                items-start
                gap-5

                rounded-2xl

                border
                border-slate-200

                p-5

                transition

                hover:border-sky-300
                hover:shadow-md
              "
            >
              {/* Icon */}

              <div
                className="
                  flex
                  h-14
                  w-14
                  shrink-0

                  items-center
                  justify-center

                  rounded-full

                  bg-sky-100

                  text-xl
                  text-sky-600

                  hidden  
                "
              >
                <Icon />
              </div>

              {/* Content */}

              <div className="flex-1">
                <h3
                  className="
                    text-lg
                    font-semibold

                    text-slate-900
                  "
                >
                  {item.title}
                </h3>

                {/* Value */}

                {item.link ? (
                  <a
                    href={item.link}
                    className="
                      mt-2
                      block

                      font-medium

                      text-sky-600

                      transition

                      hover:text-sky-700
                    "
                  >
                    {item.value}
                  </a>
                ) : (
                  <p
                    className="
                      mt-2

                      font-medium

                      text-slate-700
                    "
                  >
                    {item.value}
                  </p>
                )}

                {/* Description */}

                <p
                  className="
                    mt-2

                    text-sm
                    leading-6

                    text-slate-500
                  "
                >
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
