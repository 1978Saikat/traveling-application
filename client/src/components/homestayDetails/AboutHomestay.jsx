import { FaHouse, FaLocationDot, FaHeart } from "react-icons/fa6";

/* ==========================================================
   ABOUT HOMESTAY

   Displays the description/about information for the
   currently selected homestay.

   Expected prop:

   <AboutHomestay about={homestay.about} />

   The component does not fetch or own any data.
========================================================== */

export default function AboutHomestay({ about }) {
  /* ========================================================
     SAFETY CHECK

     Do not render the section when no about information
     is available.
  ======================================================== */

  if (!about) {
    return null;
  }

  /* ========================================================
     SUPPORT MULTIPLE DATA FORMATS

     The current homestay data may contain either:

     about: "Some description"

     or:

     about: {
       title: "...",
       description: "..."
     }

     This keeps the component flexible without changing
     the existing homestays.js structure.
  ======================================================== */

  const isObject =
    typeof about === "object" && about !== null && !Array.isArray(about);

  const title = isObject && about.title ? about.title : "About This Homestay";

  const description = isObject
    ? about.description || about.text || ""
    : String(about);

  if (!description.trim()) {
    return null;
  }

  return (
    <section
      className="
        rounded-3xl
        border
        border-slate-200
        bg-white
        p-6
        shadow-sm
        sm:p-8
      "
    >
      {/* ==================================================
          SECTION HEADER
      ================================================== */}

      <div className="flex items-start gap-4">
        {/* Icon */}

        <div
          className="
            flex
            h-12
            w-12
            shrink-0
            items-center
            justify-center
            rounded-2xl
            bg-emerald-100
            text-emerald-700
          "
        >
          <FaHouse className="text-lg" />
        </div>

        {/* Heading */}

        <div>
          <p
            className="
              text-sm
              font-semibold
              uppercase
              tracking-wider
              text-emerald-600
            "
          >
            Discover the stay
          </p>

          <h2
            className="
              mt-1
              text-2xl
              font-bold
              text-slate-900
              sm:text-3xl
            "
          >
            {title}
          </h2>
        </div>
      </div>

      {/* ==================================================
          DESCRIPTION
      ================================================== */}

      <div className="mt-7">
        <p
          className="
            text-base
            leading-8
            text-slate-600
          "
        >
          {description}
        </p>
      </div>

      {/* ==================================================
          LOCATION / HOSPITALITY MESSAGE

          This is intentionally generic. Actual location
          information is displayed by HomestayInfo, so we
          don't duplicate data here.
      ================================================== */}

      <div
        className="
          mt-8
          grid
          gap-4
          sm:grid-cols-2
        "
      >
        <div
          className="
            flex
            items-center
            gap-3
            rounded-2xl
            bg-slate-50
            px-4
            py-4
          "
        >
          <FaLocationDot
            className="
              shrink-0
              text-emerald-600
            "
          />

          <span
            className="
              text-sm
              font-medium
              text-slate-700
            "
          >
            Great local location
          </span>
        </div>

        <div
          className="
            flex
            items-center
            gap-3
            rounded-2xl
            bg-slate-50
            px-4
            py-4
          "
        >
          <FaHeart
            className="
              shrink-0
              text-emerald-600
            "
          />

          <span
            className="
              text-sm
              font-medium
              text-slate-700
            "
          >
            Authentic local hospitality
          </span>
        </div>
      </div>
    </section>
  );
}
