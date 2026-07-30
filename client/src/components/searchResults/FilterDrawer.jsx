/* ==========================================================
   FilterDrawer.jsx

   Purpose:
   --------
   Mobile & Tablet Filter Drawer.

   This component reuses all filter components
   used by the desktop sidebar.

   Used In:
   --------
   • Search.jsx

   Future Enhancements:
   --------------------
   • React Hook Form
   • Backend Integration
   • URL Search Parameters
   • Filter Reset

========================================================== */

import { useState } from "react";

import { FaFilter, FaXmark } from "react-icons/fa6";

import PropertyTypeFilter from "./filters/PropertyTypeFilter";
import PriceRangeFilter from "./filters/PriceRangeFilter";
import StarRatingFilter from "./filters/StarRatingFilter";
import GuestRatingFilter from "./filters/GuestRatingFilter";
import FacilitiesFilter from "./filters/FacilitiesFilter";
import MealPlanFilter from "./filters/MealPlanFilter";
import CancellationPolicyFilter from "./filters/CancellationPolicyFilter";

export default function FilterDrawer({ isOpen, onClose }) {
  if (!isOpen) return null;

  /* ==========================================
      Shared Price State

      Later this will come from:

      • React Hook Form
      • Context API
      • Backend Filters

  ========================================== */

  const [maxPrice, setMaxPrice] = useState(10000);

  return (
    <>
      {/* ======================================
          Drawer Backdrop
      ======================================= */}

      <div
        onClick={onClose}
        className="
          fixed
          inset-0
          z-[100]

          bg-black/50

          backdrop-blur-sm

          lg:hidden
        "
      />

      {/* ======================================
          Drawer
      ======================================= */}

      <div
        className="
          fixed

          inset-x-0
          bottom-0

          z-[110]

          flex
          max-h-[90vh]
          flex-col

          rounded-t-[32px]

          bg-white

          shadow-2xl

          lg:hidden
        "
      >
        {/* ======================================
            Header
        ======================================= */}

        <div
          className="
            flex
            items-center
            justify-between

            border-b
            border-gray-200

            px-6
            py-5
          "
        >
          <div className="flex items-center gap-3">
            <FaFilter className="text-xl text-sky-600" />

            <h2
              className="
                text-2xl
                font-bold
                text-slate-900
              "
            >
              Filters
            </h2>
          </div>

          <button
            onClick={onClose}
            className="
              flex
              h-10
              w-10
              items-center
              justify-center

              rounded-full

              bg-slate-100

              transition

              hover:bg-slate-200
            "
          >
            <FaXmark />
          </button>
        </div>

        {/* ======================================
            Scrollable Content
        ======================================= */}

        <div
          className="
            flex-1

            overflow-y-auto

            px-6
            py-6
          "
        >
          <PropertyTypeFilter />

          <hr className="my-8 border-gray-200" />

          <PriceRangeFilter maxPrice={maxPrice} setMaxPrice={setMaxPrice} />

          <hr className="my-8 border-gray-200" />

          <StarRatingFilter />

          <hr className="my-8 border-gray-200" />

          <GuestRatingFilter />

          <hr className="my-8 border-gray-200" />

          <FacilitiesFilter />

          <hr className="my-8 border-gray-200" />

          <MealPlanFilter />

          <hr className="my-8 border-gray-200" />

          <CancellationPolicyFilter />
        </div>

        {/* ======================================
            Footer
        ======================================= */}

        <div
          className="
            border-t
            border-gray-200

            bg-white

            p-5
          "
        >
          <div className="flex gap-4">
            {/* Clear Button */}

            <button
              type="button"
              className="
                flex-1

                rounded-xl

                border
                border-gray-300

                py-3

                font-semibold

                text-slate-700

                transition

                hover:bg-gray-100
              "
            >
              Clear
            </button>

            {/* Apply Button */}

            <button
              type="button"
              onClick={onClose}
              className="
                flex-1

                rounded-xl

                bg-sky-600

                py-3

                font-semibold

                text-white

                transition

                hover:bg-sky-700
              "
            >
              Apply Filters
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
