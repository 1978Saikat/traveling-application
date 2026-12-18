/* ==========================================================
   FilterSection.jsx

   Purpose:
   --------
   Reusable wrapper for every filter section.

   Used By:
   --------
   • PropertyTypeFilter
   • PriceRangeFilter
   • StarRatingFilter
   • GuestRatingFilter
   • FacilitiesFilter
   • MealPlanFilter
   • CancellationPolicyFilter

   Benefits:
   ---------
   • Removes duplicate code
   • Consistent spacing
   • Easy future styling updates

========================================================== */

export default function FilterSection({
  title,
  children,
  className = "",
}) {
  return (
    <section className={className}>
      {/* ======================================
          Section Heading
      ======================================= */}

      <h3
        className="
          text-sm
          font-semibold
          text-slate-900
          mb-2
        "
      >
        {title}
      </h3>

      {/* ======================================
          Section Content
      ======================================= */}

      <div className="space-y-4">{children}</div>
    </section>
  );
}