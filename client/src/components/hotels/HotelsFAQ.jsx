/* ==========================================================
   HotelsFAQ.jsx

   Purpose:
   --------
   Displays frequently asked questions for
   the Hotels page.

   Displays:
   • FAQ Heading
   • Expandable Questions
   • Expandable Answers

   Future Backend:
   ---------------
   FAQs can be managed from Admin Panel
   and fetched through API.

========================================================== */

import { useState } from "react";

import { FaChevronDown, FaChevronUp } from "react-icons/fa6";

const hotelFAQs = [
  {
    id: 1,
    question: "How do I book a hotel through TravelMate?",
    answer:
      "Search your destination, choose your preferred hotel, select your dates, complete the booking details, and confirm your reservation securely online.",
  },
  {
    id: 2,
    question: "Can I cancel my hotel booking?",
    answer:
      "Many hotels offer free cancellation before a specified deadline. Cancellation policies are clearly displayed on each hotel listing before booking.",
  },
  {
    id: 3,
    question: "Do all hotels include breakfast?",
    answer:
      "No. Breakfast availability depends on the hotel and room package you choose. Each listing clearly mentions whether breakfast is included.",
  },
  {
    id: 4,
    question: "Is payment made online or at the property?",
    answer:
      "Depending on the hotel, you may pay online during booking or choose hotels that support payment at the property.",
  },
  {
    id: 5,
    question: "How are hotel ratings calculated?",
    answer:
      "Ratings are based on verified guest reviews, hotel facilities, cleanliness, comfort, location, and overall guest experience.",
  },
];

export default function HotelsFAQ() {
  const [activeId, setActiveId] = useState(1);

  function toggleFAQ(id) {
    setActiveId((previous) => (previous === id ? null : id));
  }

  return (
    <section className="bg-slate-50 py-20">
      <div className="mx-auto max-w-5xl px-6">
        {/* Section Heading */}

        <div className="mx-auto max-w-3xl text-center">
          <span
            className="
              inline-block

              rounded-full

              bg-sky-100

              px-4
              py-2

              text-sm
              font-semibold
              uppercase

              text-sky-700
            "
          >
            Frequently Asked Questions
          </span>

          <h2
            className="
              mt-6

              text-4xl
              font-bold

              text-slate-900
            "
          >
            Need More Information?
          </h2>

          <p
            className="
              mt-6

              text-lg
              leading-8

              text-slate-600
            "
          >
            Find answers to the most common questions about hotel bookings,
            cancellations, payments, and more.
          </p>
        </div>

        {/* FAQ List */}

        <div className="mt-16 space-y-5">
          {hotelFAQs.map((faq) => (
            <div
              key={faq.id}
              className="
                overflow-hidden

                rounded-2xl

                border
                border-slate-200

                bg-white

                shadow-sm
              "
            >
              <button
                type="button"
                onClick={() => toggleFAQ(faq.id)}
                className="
                  flex
                  w-full
                  items-center
                  justify-between

                  px-6
                  py-5

                  text-left
                "
              >
                <h3
                  className="
                    text-lg
                    font-semibold

                    text-slate-900
                  "
                >
                  {faq.question}
                </h3>

                {activeId === faq.id ? <FaChevronUp /> : <FaChevronDown />}
              </button>

              {activeId === faq.id && (
                <div
                  className="
                    border-t
                    border-slate-200

                    px-6
                    py-5
                  "
                >
                  <p
                    className="
                      leading-8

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
      </div>
    </section>
  );
}
