/* ==========================================================
   FAQPreview.jsx

   Purpose:
   --------
   Displays a preview of frequently asked questions.

   Features:
   ---------
   • FAQ List
   • View All FAQs Button
   • Responsive Layout

   Data Source:
   ------------
   src/data/contact.js

   Future Enhancements:
   --------------------
   • FAQ Page Integration
   • Accordion Animation
   • Search FAQs
   • Backend Integration

========================================================== */

import { Link } from "react-router-dom";
import { FaCircleQuestion, FaArrowRight } from "react-icons/fa6";

import { contactFaq } from "@/data/contact";

export default function FAQPreview() {
  return (
    <section
      className="
        rounded-3xl

        border
        border-slate-200

        bg-white

        p-6
        md:p-8

        shadow-sm
      "
    >
      {/* ======================================
          Section Header
      ======================================= */}

      <div className="flex items-center gap-4">
        <div
          className="
            flex
            h-14
            w-14
            items-center
            justify-center

            rounded-full

            bg-sky-100

            text-sky-600
          "
        >
          <FaCircleQuestion className="text-xl" />
        </div>

        <div>
          <h2
            className="
              text-2xl
              font-bold

              text-slate-900
            "
          >
            Frequently Asked Questions
          </h2>

          <p
            className="
              mt-1

              text-slate-600
            "
          >
            Find quick answers to the questions our travelers ask most often.
          </p>
        </div>
      </div>

      {/* ======================================
          FAQ List
      ======================================= */}

      <div className="mt-8 space-y-4">
        {contactFaq.map((faq) => (
          <div
            key={faq.id}
            className="
              flex
              items-center
              justify-between

              rounded-2xl

              border
              border-slate-200

              p-5

              transition
              duration-300

              hover:border-sky-300
              hover:bg-sky-50
            "
          >
            <div className="flex items-start gap-4">
              <FaCircleQuestion
                className="
                  mt-1

                  shrink-0

                  text-sky-600
                "
              />

              <p
                className="
                  font-medium

                  text-slate-800
                "
              >
                {faq.question}
              </p>
            </div>

            <FaArrowRight
              className="
                shrink-0

                text-slate-400
              "
            />
          </div>
        ))}
      </div>

      {/* ======================================
          Footer Button
      ======================================= */}

      <div className="mt-8 text-center">
        <Link
          to="/faq"
          className="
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
            hover:shadow-lg
          "
        >
          View All FAQs
          <FaArrowRight />
        </Link>
      </div>
    </section>
  );
}
