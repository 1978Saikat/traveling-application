/* ==========================================================
   FAQCategory.jsx

   Purpose:
   --------
   Displays a single FAQ category with its questions.

   Used By:
   --------
   • Faq.jsx

   Props:
   ------
   • category

   Example:
   --------
   <FAQCategory category={category} />

   Future Enhancements:
   --------------------
   • Category Icons
   • Scroll Anchors
   • Deep Linking
   • Active Category Highlight
   • Backend Integration

========================================================== */

import FAQAccordion from "./FAQAccordion";

export default function FAQCategory({ category }) {
  return (
    <section
      id={category.slug}
      className="
        scroll-mt-28
      "
    >
      {/* ======================================
          Category Heading
      ======================================= */}

      <div className="mb-6">
        <h2
          className="
            text-3xl
            font-bold
            text-slate-900
          "
        >
          {category.title}
        </h2>

        <div
          className="
            mt-3

            h-1
            w-20

            rounded-full

            bg-sky-600
          "
        />
      </div>

      {/* ======================================
          Category Questions
      ======================================= */}

      <FAQAccordion questions={category.questions} />
    </section>
  );
}
