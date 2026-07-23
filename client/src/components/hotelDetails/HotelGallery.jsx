import { useState } from "react";
import { FaExpand } from "react-icons/fa6";

export default function HotelGallery({ images = [] }) {
  const [activeImage, setActiveImage] = useState(0);

  if (!images.length) {
    return (
      <section className="rounded-3xl bg-white p-10 text-center shadow-sm">
        <p className="text-gray-500">No images available.</p>
      </section>
    );
  }

  return (
    <section className="overflow-hidden rounded-3xl bg-white shadow-sm">
      <div className="grid gap-3 lg:grid-cols-[2fr_1fr]">
        {/* Main Image */}

        <div className="relative overflow-hidden">
          <img
            src={images[activeImage].image}
            alt={`Hotel ${activeImage + 1}`}
            className="
              h-[260px]
              w-full
              object-cover
              transition
              duration-500
              hover:scale-110
              sm:h-[380px]
              lg:h-[560px]
            "
          />

          {/* Expand Button */}

          <button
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

              shadow-lg
              backdrop-blur

              transition

              hover:bg-white
            "
          >
            <FaExpand />
            View Gallery
          </button>
        </div>

        {/* Thumbnail Grid */}

        <div className="grid grid-cols-2 gap-3 p-3 lg:grid-cols-2 lg:grid-rows-2">
          {images.slice(1, 5).map((image, index) => (
            <button
              key={image.id}
              onClick={() => setActiveImage(index + 1)}
              className="
                overflow-hidden
                rounded-2xl
                border-2
                border-transparent

                transition

                hover:border-sky-500
              "
            >
              <img
                src={image.image}
                alt={`Thumbnail ${index + 1}`}
                className="
                  h-32
                  w-full
                  object-cover

                  transition
                  duration-300

                  hover:scale-110
                  sm:h-40
                  lg:h-full
                "
              />
            </button>
          ))}
        </div>
      </div>

      {/* Bottom Thumbnail Strip */}

      <div className="flex gap-3 overflow-x-auto border-t border-gray-200 bg-white p-4">
        {images.map((image, index) => (
          <button
            key={image.id}
            onClick={() => setActiveImage(index)}
            className={`
              overflow-hidden
              rounded-xl
              border-2
              transition
              ${activeImage === index ? "border-sky-600" : "border-transparent"}
            `}
          >
            <img
              src={image.image}
              alt={`Thumbnail ${index + 1}`}
              className="
                h-20
                w-28
                object-cover
                transition
                duration-300
                hover:scale-110
              "
            />
          </button>
        ))}
      </div>
    </section>
  );
}
