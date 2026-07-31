/* ==========================================================
   ImageGallery.jsx

   Purpose:
   --------
   Displays a Pinterest-style image gallery showcasing
   TravelMate destinations.

   Displays:
   • Section Heading
   • Masonry Image Gallery
   • Image Title Overlay

   Data Source:
   ------------
   src/data/about.js

   Future Enhancements:
   --------------------
   • Backend Integration
   • Lightbox Preview
   • Lazy Loading
   • Image Categories
   • Infinite Scroll

========================================================== */

import { galleryImages } from "@/data/about";

export default function ImageGallery() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        {/* ======================================
            Section Header
        ======================================= */}

        <div className="mx-auto mb-16 max-w-3xl text-center">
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
            Gallery
          </span>

          <h2
            className="
              mt-6

              text-4xl
              font-bold

              text-slate-900
            "
          >
            Explore Beautiful Destinations
          </h2>

          <p
            className="
              mt-6

              text-lg
              leading-8

              text-slate-600
            "
          >
            Every destination has its own unique beauty. Discover the places
            waiting for your next unforgettable journey.
          </p>
        </div>

        {/* ======================================
            Masonry Gallery
        ======================================= */}

        <div
          className="
            columns-1
            gap-6

            sm:columns-2

            lg:columns-3

            xl:columns-4
          "
        >
          {galleryImages.map((image) => (
            <div
              key={image.id}
              className="
                group

                relative

                mb-6

                overflow-hidden

                rounded-3xl

                break-inside-avoid

                shadow-md

                transition
                duration-300

                hover:shadow-2xl
              "
            >
              {/* Image */}

              <img
                src={image.image}
                alt={image.title}
                className="
                  w-full

                  object-cover

                  transition
                  duration-700

                  group-hover:scale-110
                "
              />

              {/* Overlay */}

              <div
                className="
                  absolute
                  inset-0

                  flex
                  items-end

                  bg-gradient-to-t
                  from-slate-900/80
                  via-transparent
                  to-transparent

                  opacity-0

                  transition
                  duration-500

                  group-hover:opacity-100
                "
              >
                <div className="p-6">
                  <h3
                    className="
                      text-2xl
                      font-bold

                      text-white
                    "
                  >
                    {image.title}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
