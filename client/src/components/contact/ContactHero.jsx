/* ==========================================================
   ContactHero.jsx

   Purpose:
   --------
   Hero section for the Contact page.

   Displays:

   • Badge
   • Title
   • Description

   Data Source:
   ------------
   src/data/contact.js

========================================================== */

import { contactHero } from "@/data/contact";

export default function ContactHero() {
  return (
    <section
      className="
        relative
        overflow-hidden

        rounded-3xl

        bg-gradient-to-r
        from-sky-600
        via-sky-700
        to-indigo-700

        px-6
        py-16

        text-white

        shadow-lg

        md:px-12
        md:py-24
      "
    >
      {/* ======================================
          Background Decoration
      ======================================= */}

      <div
        className="
          absolute
          -top-20
          -right-20

          h-64
          w-64

          rounded-full

          bg-white/10
        "
      />

      <div
        className="
          absolute
          -bottom-24
          -left-20

          h-72
          w-72

          rounded-full

          bg-white/5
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
          max-w-4xl

          text-center
        "
      >
        {/* Badge */}

        <span
          className="
            inline-flex
            items-center

            rounded-full

            bg-white/20

            px-5
            py-2

            text-sm
            font-semibold
            tracking-wide
          "
        >
          {contactHero.badge}
        </span>

        {/* Heading */}

        <h1
          className="
            mt-6

            text-4xl
            font-extrabold

            leading-tight

            md:text-6xl
          "
        >
          {contactHero.title}
        </h1>

        {/* Description */}

        <p
          className="
            mx-auto

            mt-6

            max-w-3xl

            text-lg
            leading-8

            text-sky-100

            md:text-xl
          "
        >
          {contactHero.description}
        </p>
      </div>
    </section>
  );
}
