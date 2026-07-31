/* ==========================================================
   AboutStory.jsx

   Purpose:
   --------
   Displays the "Who We Are" section.

   Displays:
   • Section Title
   • Company Story
   • Supporting Image

   Data Source:
   ------------
   src/data/about.js

   Future Enhancements:
   --------------------
   • Backend Integration
   • Animated Counters
   • Founder Message
   • Video Introduction

========================================================== */

import { aboutStory } from "@/data/about";

export default function AboutStory() {
  return (
    <section className="bg-white py-20">
      <div
        className="
          mx-auto
          grid
          max-w-7xl
          items-center
          gap-16

          px-6

          lg:grid-cols-2
        "
      >
        {/* ======================================
            Image
        ======================================= */}

        <div
          className="
            overflow-hidden

            rounded-3xl

            shadow-xl
          "
        >
          <img
            src={aboutStory.image}
            alt={aboutStory.title}
            className="
              h-full
              w-full

              object-cover

              transition
              duration-500

              hover:scale-105
            "
          />
        </div>

        {/* ======================================
            Content
        ======================================= */}

        <div>
          {/* Small Label */}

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
            Our Story
          </span>

          {/* Heading */}

          <h2
            className="
              mt-6

              text-4xl
              font-bold

              text-slate-900
            "
          >
            {aboutStory.title}
          </h2>

          {/* Story Paragraphs */}

          <div className="mt-8 space-y-6">
            {aboutStory.description.map((paragraph, index) => (
              <p
                key={index}
                className="
                  text-lg
                  leading-8

                  text-slate-600
                "
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
