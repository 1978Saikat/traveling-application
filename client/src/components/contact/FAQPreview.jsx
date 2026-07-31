/* ==========================================================
   FAQPreview.jsx

   Purpose:
   --------
   Displays a preview of frequently asked questions.

   Features:
   ---------
   • Accordion
   • Single expanded item
   • View All FAQs button

========================================================== */

import { useState } from "react";
import { Link } from "react-router-dom";

import {
  FaCircleQuestion,
  FaChevronDown,
  FaChevronUp,
  FaArrowRight,
} from "react-icons/fa6";

import { contactFaq } from "@/data/faq";

export default function FAQPreview() {
  /* ==========================================
      Accordion State
  ========================================== */

  const [openId, setOpenId] = useState(1);

  const toggleQuestion = (id) => {
    setOpenId((current) => (current === id ? null : id));
  };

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
          <h2 className="text-2xl font-bold text-slate-900">
            Frequently Asked Questions
          </h2>

          <p className="mt-1 text-slate-600">
            Find quick answers to the questions our travelers ask most often.
          </p>
        </div>
      </div>

      {/* ======================================
          Accordion
      ======================================= */}

      <div className="mt-8 space-y-4">
        {contactFaq.slice(0, 4).map((faq) => (
          <div
            key={faq.id}
            className="
              overflow-hidden
              rounded-2xl
              border
              border-slate-200
              transition-all
              duration-300
            "
          >
            {/* Question */}

            <button
              type="button"
              onClick={() => toggleQuestion(faq.id)}
              className="
                flex
                w-full
                items-center
                justify-between

                p-5

                text-left

                transition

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

                <span
                  className="
                    font-semibold
                    text-slate-800
                  "
                >
                  {faq.question}
                </span>
              </div>

              {openId === faq.id ? (
                <FaChevronUp className="text-sky-600" />
              ) : (
                <FaChevronDown className="text-slate-500" />
              )}
            </button>

            {/* Answer */}

            {openId === faq.id && (
              <div
                className="
                  border-t
                  border-slate-200

                  bg-slate-50

                  px-6
                  py-5
                "
              >
                <p
                  className="
                    leading-7
                    text-slate-600
                  "
                >
                  {faq.answer}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* ======================================
          View All FAQs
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
