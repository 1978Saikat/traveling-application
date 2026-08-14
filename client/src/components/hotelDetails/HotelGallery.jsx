import { useState } from "react";
import { FaExpand } from "react-icons/fa6";

/*
  ============================================================
  HOTEL GALLERY
  ============================================================

  Purpose:
  Displays the hotel's images and allows the user to:

  1. View the main hotel image.
  2. Select an image from the thumbnail grid.
  3. Select an image from the bottom thumbnail strip.
  4. See which image is currently active.

  ------------------------------------------------------------
  DATA FLOW
  ------------------------------------------------------------

  HotelDetails.jsx
        ↓
  selected hotel
        ↓
  hotel.images
        ↓
  <HotelGallery images={hotel.images} />

  ------------------------------------------------------------
  IMPORTANT
  ------------------------------------------------------------

  The current hotels.js structure stores images as strings:

    images: [
      "/images/hotels/hotel-1/hero.jpg",
      "/images/hotels/hotel-1/room.jpg",
      "/images/hotels/hotel-1/pool.jpg"
    ]

  Therefore this component must use:

    images[index]

  NOT:

    images[index].image

  There is also no need for image.id because the array
  index can be used as the React key for this static image list.
  ============================================================
*/

export default function HotelGallery({ images = [], hotelName = "Hotel" }) {
  /*
    ============================================================
    ACTIVE IMAGE
    ============================================================

    activeImage stores the index of the image currently shown
    as the large/main image.

    Example:

      activeImage = 0
      → images[0]

      activeImage = 2
      → images[2]
    ============================================================
  */

  const [activeImage, setActiveImage] = useState(0);

  /*
    ============================================================
    SAFETY CHECK
    ============================================================

    If the selected hotel does not have any images, we display
    a simple fallback message instead of trying to access
    images[0].
    ============================================================
  */

  if (!images.length) {
    return (
      <section className="rounded-3xl border border-gray-200 bg-white p-8">
        <p className="text-center text-gray-500">No images available.</p>
      </section>
    );
  }

  /*
    ============================================================
    MAIN GALLERY
    ============================================================
  */

  return (
    <section
      className="
        overflow-hidden
        rounded-3xl
        border
        border-gray-200
        bg-white
        shadow-sm
      "
    >
      {/* ======================================================
          MAIN IMAGE AREA
      ====================================================== */}

      <div className="relative overflow-hidden">
        <img
          src={images[activeImage]}
          alt={`${hotelName} - Image ${activeImage + 1}`}
          className="
            h-[260px]
            w-full
            object-cover

            transition
            duration-500

            sm:h-[380px]
            lg:h-[560px]
          "
        />

        {/* ====================================================
            EXPAND / GALLERY BUTTON
            ----------------------------------------------------

            At this stage this button is only a UI element.

            We are not adding a modal/lightbox yet because
            that is a separate gallery feature.

            We can implement the full-screen gallery later
            without changing the hotel data structure.
        ==================================================== */}

        <button
          type="button"
          className="
            absolute
            right-5
            top-5

            flex
            items-center
            gap-2

            rounded-full
            bg-white/90

            px-4
            py-2

            text-sm
            font-semibold
            text-slate-900

            shadow-lg
            backdrop-blur

            transition

            hover:bg-white

            hidden
          "
        >
          <FaExpand />
          View Gallery
        </button>
      </div>

      {/* ======================================================
          THUMBNAIL GRID
          ------------------------------------------------------

          We display images 2 through 5 here.

          images.slice(1, 5)

          means:

            image index 1
            image index 2
            image index 3
            image index 4

          The first image is already displayed as the main
          image above.
      ====================================================== */}

      {images.length > 1 && (
        <div
          className="
            grid
            grid-cols-2
            gap-3
            p-3

            lg:grid-cols-2
            lg:grid-rows-2
          "
        >
          {images.slice(1, 5).map((image, index) => {
            /*
              Because we removed the old image object structure,
              the actual image index is:

                index + 1

              Example:

                index = 0 → actual image index 1
                index = 1 → actual image index 2
            */

            const imageIndex = index + 1;

            return (
              <button
                key={imageIndex}
                type="button"
                onClick={() => setActiveImage(imageIndex)}
                className={`
                  overflow-hidden
                  rounded-2xl
                  border-2

                  transition

                  ${
                    activeImage === imageIndex
                      ? "border-sky-500"
                      : "border-transparent"
                  }
                `}
              >
                <img
                  src={image}
                  alt={`${hotelName} - Image ${imageIndex + 1}`}
                  className="
                    h-32
                    w-full
                    object-cover

                    transition
                    duration-300

                    hover:scale-105

                    sm:h-40
                    lg:h-full
                  "
                />
              </button>
            );
          })}
        </div>
      )}

      {/* ======================================================
          BOTTOM THUMBNAIL STRIP
          ------------------------------------------------------

          Displays every image horizontally.

          Clicking a thumbnail changes activeImage and
          therefore changes the main image above.
      ====================================================== */}

      <div
        className="
          flex
          gap-3
          overflow-x-auto

          border-t
          border-gray-200

          bg-white
          p-4
        "
      >
        {images.map((image, index) => (
          <button
            key={index}
            type="button"
            onClick={() => setActiveImage(index)}
            className={`
              shrink-0
              overflow-hidden
              rounded-xl
              border-2

              transition

              ${activeImage === index ? "border-sky-600" : "border-transparent"}
            `}
          >
            <img
              src={image}
              alt={`${hotelName} - Thumbnail ${index + 1}`}
              className="
                h-20
                w-28
                object-cover

                transition
                duration-300

                hover:scale-105
              "
            />
          </button>
        ))}
      </div>
    </section>
  );
}
