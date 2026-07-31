/* ==========================================================
   AboutCTA.jsx

   Purpose:
   --------
   Final Call-to-Action section for the About page.

   Displays:
   • Background Image
   • Title
   • Description
   • Primary Button
   • Secondary Button

   Data Source:
   ------------
   src/data/about.js

   Future Enhancements:
   --------------------
   • Backend Integration
   • Video Background
   • Dynamic Promotions
   • Seasonal Campaigns

========================================================== */

import { Link } from "react-router-dom";
import { FaArrowRight, FaPhone } from "react-icons/fa6";

import aboutCTAImg from "@/assets/images/about/aboutCTAImg.png";

import { aboutCTA } from "@/data/about";

export default function AboutCTA() {
  return (
    <section className="relative overflow-hidden py-24">
      {/* ======================================
          Background Image
      ======================================= */}

      <div
        className="
          absolute
          inset-0

          bg-cover
          bg-center
          bg-no-repeat

        "
        style={{
          backgroundImage: `url(${aboutCTAImg})`,
        }}
      />

      {/* Dark Overlay */}

      <div
        className="
          absolute
          inset-0

          bg-slate-900/70
        "
      />

      {/* ======================================
          Content
      ======================================= */}

      <div
        className="
          relative
          z-10

          mx-auto
          max-w-5xl

          px-6

          text-center
        "
      >
        {/* Heading */}

        <h2
          className="
            text-4xl
            font-bold

            leading-tight

            text-white

            md:text-5xl
          "
        >
          {aboutCTA.title}
        </h2>

        {/* Description */}

        <p
          className="
            mx-auto
            mt-8
            max-w-3xl

            text-lg
            leading-8

            text-slate-200
          "
        >
          {aboutCTA.description}
        </p>

        {/* Buttons */}

        <div
          className="
            mt-12

            flex
            flex-col
            justify-center
            gap-5

            sm:flex-row
          "
        >
          {/* Primary Button */}

          <Link
            to={aboutCTA.primaryButtonLink}
            className="
              inline-flex
              items-center
              justify-center
              gap-3

              rounded-xl

              bg-sky-600

              px-8
              py-4

              font-semibold

              text-white

              transition
              duration-300

              hover:bg-sky-700
              hover:shadow-xl
            "
          >
            {aboutCTA.primaryButtonText}

            <FaArrowRight />
          </Link>

          {/* Secondary Button */}

          <Link
            to={aboutCTA.secondaryButtonLink}
            className="
              inline-flex
              items-center
              justify-center
              gap-3

              rounded-xl

              border
              border-white

              bg-white/10

              px-8
              py-4

              font-semibold

              text-white

              backdrop-blur-sm

              transition
              duration-300

              hover:bg-white
              hover:text-slate-900
            "
          >
            <FaPhone />

            {aboutCTA.secondaryButtonText}
          </Link>
        </div>
      </div>
    </section>
  );
}
