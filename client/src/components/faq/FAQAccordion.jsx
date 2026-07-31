/* ==========================================================
   FAQAccordion.jsx

   Purpose:
   --------
   Reusable accordion component for FAQs.

   Used By:
   --------
   • Contact Page (FAQPreview.jsx)
   • FAQ Page (Faq.jsx)

   Features:
   ---------
   • Single expanded item
   • Smooth UI
   • Reusable
   • Responsive

========================================================== */

import { useState } from "react";

import { FaCircleQuestion, FaChevronDown, FaChevronUp } from "react-icons/fa6";

export default function FAQAccordion({ questions = [], defaultOpenId = null }) {
  const [openId, setOpenId] = useState(defaultOpenId);

  const toggleQuestion = (id) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <div className="space-y-4">
      {questions.map((faq) => (
        <div
          key={faq.id}
          className="
            overflow-hidden

            rounded-2xl

            border
            border-slate-200

            bg-white

            transition
            duration-300
          "
        >
          {/* ======================================
              Question
          ======================================= */}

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

          {/* ======================================
              Answer
          ======================================= */}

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
  );
}
