/* ==========================================================
   AboutHero.jsx

   Purpose:
   --------
   Hero section of the About Us page.

========================================================== */

import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa6";

import aboutHeroVideo from "@/assets/images/about/aboutHero.mp4";

import { aboutHero } from "@/data/about";

export default function AboutHero() {
  return (
    <section
      className="
        relative

        flex
        min-h-[650px]
        items-center
        justify-center

        overflow-hidden
      "
    >
      {/* ======================================
          Background Video
      ======================================= */}

      <video
        className="
          absolute
          inset-0

          h-full
          w-full

          object-cover
        "
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      >
        <source src={aboutHeroVideo} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* ======================================
          Dark Overlay
      ======================================= */}

      <div
        className="
          absolute
          inset-0

          bg-slate-900/65
        "
      />

      {/* ======================================
          Hero Content
      ======================================= */}

      <div
        className="
          relative
          z-10

          mx-auto

          flex
          max-w-6xl
          flex-wrap
          justify-center
          items-center
        
          px-6

          text-center
        "
      >
        

        {/* Title */}

        <h1
          className="
            mt-0

            text-4xl
            font-extrabold

            leading-tight

            text-white

            sm:text-5xl

            lg:text-6xl
          "
        >
          {aboutHero.title}
        </h1>

        {/* Subtitle */}

        <p
          className="
            mt-6

            max-w-3xl

            text-lg
            leading-8

            text-slate-200

            md:text-xl
          "
        >
          {aboutHero.subtitle}
        </p>

        {/* Description */}

        <p
          className="
            mt-6

            max-w-4xl

            leading-8

            text-slate-300
          "
        >
          {aboutHero.description}
        </p>

        {/* CTA Button */}

        <Link
          to={aboutHero.buttonLink}
          className="
            mt-10

            inline-flex
            items-center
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
            hover:shadow-sky-700/20
          "
        >
          {aboutHero.buttonText}

          <FaArrowRight />
        </Link>
      </div>
    </section>
  );
}
