/* ==========================================================
   FeaturedHomestays.jsx

   Purpose:
   --------
   Displays the featured homestays collection on the
   Homestays listing page.

   Responsibilities:
   • Select featured homestays
   • Render HomestayCard components
   • Provide a link to all homestays

   Data:
   -----
   Uses the same homestays data source as the main
   Homestays page.

   Future Backend:
   ---------------
   When homestay data moves to MongoDB, this component
   can receive the same records from the backend without
   changing the card structure.
========================================================== */

import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa6";

import homestayData from "@/data/homestays";

import HomestayCard from "./HomestayCard";

/* ==========================================================
   FEATURED HOMESTAYS
========================================================== */

export default function FeaturedHomestays({ homestays = homestayData }) {
  /* --------------------------------------------------------
     Select only homestays marked as featured.

     This keeps the component reusable:
     • <FeaturedHomestays /> uses the main data source.
     • <FeaturedHomestays homestays={someData} /> can use
       another data set when required.
  -------------------------------------------------------- */

  const featuredHomestays = homestays.filter(
    (homestay) => homestay.featured,
  );

  /* --------------------------------------------------------
     Nothing to display when there are no featured homestays.
  -------------------------------------------------------- */

  if (!featuredHomestays.length) {
    return null;
  }

  return (
    <section className="bg-slate-50 py-20 hidden">
      <div className="mx-auto max-w-7xl px-6">
        {/* ==================================================
            SECTION HEADER
        ================================================== */}

        <div className="text-center">
          <span
            className="
              inline-flex
              items-center
              rounded-full
              bg-emerald-100
              px-5
              py-2
              text-sm
              font-semibold
              uppercase
              tracking-wider
              text-emerald-700
            "
          >
            Handpicked Collection
          </span>

          <h2
            className="
              mt-6
              text-4xl
              font-bold
              text-slate-900
              lg:text-5xl
            "
          >
            Featured Homestays
          </h2>

          <p
            className="
              mx-auto
              mt-6
              max-w-3xl
              text-lg
              leading-8
              text-slate-600
            "
          >
            Carefully selected homes offering authentic hospitality,
            breathtaking surroundings, and unforgettable local experiences.
          </p>
        </div>

        {/* ==================================================
            FEATURED HOMESTAY CARDS
        ================================================== */}

        <div
          className="
            mt-16
            grid
            grid-cols-1
            gap-8
            md:grid-cols-2
            xl:grid-cols-3
          "
        >
          {featuredHomestays.map((homestay) => (
            <HomestayCard key={homestay.id} homestay={homestay} />
          ))}
        </div>

        {/* ==================================================
            EXPLORE ALL CTA
        ================================================== */}

        <div className="mt-16 text-center">
          <Link
            to="/homestays"
            className="
              inline-flex
              items-center
              gap-3
              rounded-xl
              bg-emerald-600
              px-8
              py-4
              font-semibold
              text-white
              transition
              duration-300
              hover:bg-emerald-700
              hover:shadow-lg
            "
          >
            Explore All Homestays
            <FaArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
}
