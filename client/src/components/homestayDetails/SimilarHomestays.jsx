import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa6";

import HomestayCard from "@/components/homestays/HomestayCard";

/* ==========================================================
   SIMILAR HOMESTAYS

   Displays homestays related to the current homestay.

   Expected usage:

   <SimilarHomestays
     homestays={homestay.similarHomestays}
   />

   This component is presentational only.

   The parent page remains responsible for selecting the
   related homestays from the main homestay data.
========================================================== */

export default function SimilarHomestays({ homestays = [] }) {
  /* ========================================================
     SAFETY CHECK
  ======================================================== */

  if (!Array.isArray(homestays) || homestays.length === 0) {
    return null;
  }

  /* ========================================================
     LIMIT RESULTS

     Keep the details page focused and prevent a large list
     from appearing underneath the main content.
  ======================================================== */

  const similarHomestays = homestays.slice(0, 3);

  return (
    <section
      className="
        rounded-3xl
        border
        border-slate-200
        bg-white
        p-6
        shadow-sm
        md:p-8
      "
    >
      {/* ====================================================
          HEADER
      ==================================================== */}

      <div
        className="
          flex
          flex-col
          gap-4
          sm:flex-row
          sm:items-end
          sm:justify-between
        "
      >
        <div>
          <span
            className="
              inline-flex
              items-center
              rounded-full
              bg-emerald-50
              px-4
              py-2
              text-sm
              font-semibold
              text-emerald-700
            "
          >
            You May Also Like
          </span>

          <h2
            className="
              mt-4
              text-2xl
              font-bold
              text-slate-900
              md:text-3xl
            "
          >
            Similar Homestays Saikat
          </h2>

          <p
            className="
              mt-3
              max-w-2xl
              leading-7
              text-slate-600
            "
          >
            Explore other homestays that offer similar experiences, locations
            and amenities.
          </p>
        </div>

        {/* --------------------------------------------
            VIEW ALL
        --------------------------------------------- */}

        <Link
          to="/homestays"
          className="
            hidden
            shrink-0
            items-center
            gap-2
            text-sm
            font-semibold
            text-emerald-700
            transition
            hover:text-emerald-800
          "
        >
          View All Homestays
          <FaArrowRight />
        </Link>
      </div>

      {/* ====================================================
          SIMILAR HOMESTAY GRID
      ==================================================== */}

      <div
        className="
          mt-8
          grid
          gap-6
          md:grid-cols-2
          xl:grid-cols-2
        "
      >
        {similarHomestays.map((homestay) => (
          <HomestayCard
            key={homestay.id}
            homestay={homestay}
          />
        ))}
      </div>
    </section>
  );
}
