export default function AboutHotel({ about }) {
  /*
  ==========================================================
  ABOUT HOTEL COMPONENT
  ----------------------------------------------------------
  This component displays the hotel's detailed description
  and the important highlights of the property.

  DATA SOURCE
  ----------------------------------------------------------
  The information comes from:

  src/data/hotels.js

  Example structure:

  about: {
    title: "...",
    description: "...",
    highlights: [...]
  }

  IMPORTANT
  ----------------------------------------------------------
  FAQ data is NOT handled here.

  FAQs are maintained separately as a global section/page.
  ==========================================================
  */

  /*
  ==========================================================
  SAFETY CHECK
  ----------------------------------------------------------
  If the selected hotel does not contain an "about" object,
  there is nothing for this component to display.

  Returning null prevents React from rendering an empty
  section.
  ==========================================================
  */

  if (!about) {
    return null;
  }

  /*
  ==========================================================
  EXTRACT ABOUT DATA
  ----------------------------------------------------------
  Use fallback values so the component does not break if
  optional data is missing from a hotel record.
  ==========================================================
  */

  const title = about.title || "About This Hotel";

  const description = about.description || "";

  const highlights = Array.isArray(about.highlights) ? about.highlights : [];

  /*
  ==========================================================
  RENDER
  ==========================================================
  */

  return (
    <section
      className="
        rounded-3xl
        border
        border-gray-200
        bg-white
        p-5
        shadow-sm

        md:p-6
        lg:p-8
      "
    >
      {/* ==================================================
          SECTION HEADING
      ================================================== */}

      <div>
        <h2
          className="
            text-2xl
            font-bold
            text-slate-900

            md:text-3xl
          "
        >
          {title}
        </h2>

        <div
          className="
            mt-4
            h-1
            w-16
            rounded-full
            bg-sky-600
          "
        />
      </div>

      {/* ==================================================
          HOTEL DESCRIPTION
          --------------------------------------------------
          The description is stored as one text value in the
          merged hotels.js structure.
      ================================================== */}

      {description && (
        <div
          className="
            mt-6
            space-y-4
            text-base
            leading-8
            text-gray-600
          "
        >
          <p>{description}</p>
        </div>
      )}

      {/* ==================================================
          PROPERTY HIGHLIGHTS
          --------------------------------------------------
          Highlights are displayed as individual items.

          Example:

          highlights: [
            "Luxury 5-Star Property",
            "Walking Distance from Mall Road",
            "Panoramic Mountain Views"
          ]
      ================================================== */}

      {highlights.length > 0 && (
        <div className="mt-8">
          <h3
            className="
              text-xl
              font-semibold
              text-slate-900
            "
          >
            Property Highlights
          </h3>

          <div
            className="
              mt-4
              grid
              gap-3

              sm:grid-cols-2
            "
          >
            {highlights.map((highlight, index) => (
              <div
                key={`${highlight}-${index}`}
                className="
                  flex
                  items-start
                  gap-3

                  rounded-2xl
                  border
                  border-gray-200
                  bg-slate-50

                  px-4
                  py-3

                  transition

                  hover:border-sky-200
                  hover:bg-sky-50
                "
              >
                {/* Highlight Icon */}

                <span
                  className="
                    mt-0.5
                    flex
                    h-6
                    w-6
                    shrink-0
                    items-center
                    justify-center

                    rounded-full

                    bg-green-100
                    text-sm
                    font-bold
                    text-green-600
                  "
                >
                  ✓
                </span>

                {/* Highlight Text */}

                <span
                  className="
                    text-sm
                    font-medium
                    leading-6
                    text-slate-700
                  "
                >
                  {highlight}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
