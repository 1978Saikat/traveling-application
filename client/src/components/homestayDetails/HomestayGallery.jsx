import { useState } from "react";

import { FaChevronLeft, FaChevronRight, FaExpand } from "react-icons/fa6";

/* ==========================================================
   HomestayGallery

   Purpose:
   --------
   Displays the image gallery for a homestay details page.

   Data Source:
   ------------
   homestays.js

   Image priority:
   ---------------
   1. gallery
   2. images
   3. thumbnail

   The component does not modify the homestay data.

   Expected usage:

   <HomestayGallery
     images={homestay.gallery || homestay.images || []}
   />

========================================================== */

export default function HomestayGallery({ images = [] }) {
  /* ========================================================
     NORMALIZE IMAGES

     Make sure we always work with an array.

     This prevents errors if the data is temporarily:
       - undefined
       - null
       - empty
       - incorrectly formatted
  ======================================================== */

  const galleryImages = Array.isArray(images) ? images.filter(Boolean) : [];

  /* ========================================================
     EMPTY STATE

     There is nothing to display if no gallery images exist.
  ======================================================== */

  if (!galleryImages.length) {
    return (
      <div
        className="
          flex
          h-72
          items-center
          justify-center

          overflow-hidden
          rounded-3xl

          bg-slate-100

          text-slate-500

          md:h-96
        "
      >
        <p>No images available</p>
      </div>
    );
  }

  /* ========================================================
     STATE

     The first gallery image is displayed initially.
  ======================================================== */

  const [activeIndex, setActiveIndex] = useState(0);

  /* ========================================================
     CURRENT IMAGE
  ======================================================== */

  const activeImage = galleryImages[activeIndex];

  /* ========================================================
     PREVIOUS IMAGE
  ======================================================== */

  function showPrevious() {
    setActiveIndex((current) =>
      current === 0 ? galleryImages.length - 1 : current - 1,
    );
  }

  /* ========================================================
     NEXT IMAGE
  ======================================================== */

  function showNext() {
    setActiveIndex((current) =>
      current === galleryImages.length - 1 ? 0 : current + 1,
    );
  }

  return (
    <div className="w-full">
      {/* ==================================================
          MAIN GALLERY
      ================================================== */}

      <div
        className="
          grid
          gap-3

          lg:grid-cols-[2fr_1fr]
        "
      >
        {/* ================================================
            MAIN IMAGE
        ================================================ */}

        <div
          className="
            group
            relative

            h-72
            overflow-hidden

            rounded-3xl

            bg-slate-100

            md:h-[460px]
          "
        >
          <img
            src={activeImage}
            alt={`Homestay photo ${activeIndex + 1}`}
            className="
              h-full
              w-full

              object-cover

              transition-transform
              duration-500

              group-hover:scale-105
            "
          />

          {/* ==============================================
              IMAGE COUNTER
          ============================================== */}

          <div
            className="
              absolute
              bottom-5
              left-5

              rounded-full

              bg-black/70

              px-4
              py-2

              text-sm
              font-medium

              text-white
            "
          >
            {activeIndex + 1} / {galleryImages.length}
          </div>

          {/* ==============================================
              PREVIOUS BUTTON
          ============================================== */}

          {galleryImages.length > 1 && (
            <button
              type="button"
              onClick={showPrevious}
              aria-label="Previous image"
              className="
                absolute
                left-4
                top-1/2

                flex
                h-11
                w-11
                -translate-y-1/2

                items-center
                justify-center

                rounded-full

                bg-white/90

                text-slate-900

                shadow-lg

                transition

                hover:bg-white
              "
            >
              <FaChevronLeft />
            </button>
          )}

          {/* ==============================================
              NEXT BUTTON
          ============================================== */}

          {galleryImages.length > 1 && (
            <button
              type="button"
              onClick={showNext}
              aria-label="Next image"
              className="
                absolute
                right-4
                top-1/2

                flex
                h-11
                w-11
                -translate-y-1/2

                items-center
                justify-center

                rounded-full

                bg-white/90

                text-slate-900

                shadow-lg

                transition

                hover:bg-white
              "
            >
              <FaChevronRight />
            </button>
          )}

          {/* ==============================================
              FULLSCREEN / VIEW BUTTON

              UI only for now.

              We are not introducing a modal/lightbox system
              until the gallery component itself is stable.
          ============================================== */}

          <button
            type="button"
            aria-label="View larger image"
            className="
              absolute
              right-4
              top-4

              flex
              h-11
              w-11

              items-center
              justify-center

              rounded-full

              bg-black/60

              text-white

              transition

              hover:bg-black/80

              hidden
            "
          >
            <FaExpand />
          </button>
        </div>

        {/* ================================================
            DESKTOP THUMBNAILS

            Show up to four additional images.

            The main image is already displayed separately.
        ================================================ */}

        <div
          className="
            hidden

            grid-cols-2
            gap-3

            lg:grid
          "
        >
          {galleryImages.slice(1, 5).map((image, index) => {
            const imageIndex = index + 1;

            const isActive = imageIndex === activeIndex;

            return (
              <button
                key={`${image}-${imageIndex}`}
                type="button"
                onClick={() => setActiveIndex(imageIndex)}
                className={`
                  group
                  relative
                  overflow-hidden
                  rounded-2xl

                  bg-slate-100

                  ${isActive ? "ring-2 ring-emerald-600 ring-offset-2" : ""}
                `}
                aria-label={`View image ${imageIndex + 1}`}
              >
                <img
                  src={image}
                  alt={`Homestay photo ${imageIndex + 1}`}
                  className="
                    h-full
                    min-h-40
                    w-full

                    object-cover

                    transition-transform
                    duration-500

                    group-hover:scale-105
                  "
                />

                {/* ==========================================
                    MORE IMAGES OVERLAY

                    If there are more than five images,
                    indicate that additional photos exist.
                ========================================== */}

                {imageIndex === 4 && galleryImages.length > 5 && (
                  <div
                    className="
                        absolute
                        inset-0

                        flex
                        items-center
                        justify-center

                        bg-black/50

                        text-lg
                        font-semibold

                        text-white
                      "
                  >
                    +{galleryImages.length - 5} more
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* ==================================================
          MOBILE THUMBNAILS
      ================================================== */}

      {galleryImages.length > 1 && (
        <div
          className="
            mt-3

            flex
            gap-3

            overflow-x-auto

            pb-2

            lg:hidden
          "
        >
          {galleryImages.map((image, index) => (
            <button
              key={`${image}-mobile-${index}`}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={`
                relative
                h-20
                w-24

                shrink-0

                overflow-hidden
                rounded-xl

                bg-slate-100

                ${
                  index === activeIndex
                    ? "ring-2 ring-emerald-600 ring-offset-2"
                    : ""
                }
              `}
              aria-label={`View image ${index + 1}`}
            >
              <img
                src={image}
                alt={`Homestay thumbnail ${index + 1}`}
                className="
                  h-full
                  w-full

                  object-cover
                "
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
