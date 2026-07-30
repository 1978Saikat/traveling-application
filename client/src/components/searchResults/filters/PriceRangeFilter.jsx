/* ==========================================================
   PriceRangeFilter.jsx

   Purpose:
   --------
   Displays the Price Range filter used on the
   Search page.

   This component is shared by:

   • FilterSidebar (Desktop)
   • FilterDrawer (Mobile)

   Future Enhancements:
   --------------------
   • Dual Range Slider
   • React Hook Form
   • Backend Integration
   • Currency Selection
   • Saved Filter Preferences

   Learning Notes:
   ---------------
   The current version uses a single slider
   controlled by the parent component.

========================================================== */
import FilterSection from "./FilterSection";
export default function PriceRangeFilter({ maxPrice, setMaxPrice }) {
  return (
    <FilterSection title="Price Range">

      {/* ======================================
          Price Labels
      ======================================= */}

      <div
        className="
          mt-5

          flex
          items-center
          justify-between
        "
      >
        {/* Minimum Price */}

        <span
          className="
            rounded-lg

            bg-slate-100

            px-3
            py-2

            text-sm
            font-medium

            text-slate-700
          "
        >
          ₹2,000
        </span>

        {/* Maximum Price */}

        <span
          className="
            rounded-lg

            bg-slate-100

            px-3
            py-2

            text-sm
            font-medium

            text-slate-700
          "
        >
          ₹{maxPrice.toLocaleString("en-IN")}
        </span>
      </div>

      {/* ======================================
          Price Slider
      ======================================= */}

      <div className="mt-6">
        <input
          type="range"
          min="2000"
          max="20000"
          step="500"
          value={maxPrice}
          onChange={(event) => setMaxPrice(Number(event.target.value))}
          className="
            h-2
            w-full

            cursor-pointer

            accent-sky-600
          "
        />
      </div>

      {/* ======================================
          Selected Price
      ======================================= */}

      <p
        className="
          mt-4

          text-center

          text-sm

          text-slate-500
        "
      >
        Showing hotels up to{" "}
        <span className="font-semibold text-sky-600">
          ₹{maxPrice.toLocaleString("en-IN")}
        </span>
      </p>
    </FilterSection>
  );
}
