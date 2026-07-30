/* ==========================================================
   CancellationPolicyFilter.jsx

   Purpose:
   --------
   Displays the Cancellation Policy filter used in
   the Search page.

   Used By:
   --------
   • FilterSidebar
   • FilterDrawer

   Data Source:
   ------------
   • src/data/filters.js

========================================================== */
import FilterSection from "./FilterSection";
import { cancellationPolicies } from "@/data/filters";

export default function CancellationPolicyFilter() {
  return (
    <FilterSection title="Cancellation Policy">

      {/* ======================================
          Policy List
      ======================================= */}

      <div className="mt-5 space-y-4">
        {cancellationPolicies.map((policy) => {
          const Icon = policy.icon;

          return (
            <label
              key={policy.id}
              className="
                flex
                cursor-pointer
                items-start
                gap-3
                select-none
              "
            >
              {/* Checkbox */}

              <input
                type="checkbox"
                value={policy.id}
                className="
                  mt-1
                  h-5
                  w-5
                  rounded
                  accent-sky-600
                "
              />

              {/* Icon */}

              <div
                className="
                  flex
                  h-10
                  w-10
                  shrink-0
                  items-center
                  justify-center

                  rounded-full
                  bg-slate-100
                "
              >
                <Icon
                  className={`
                    text-lg
                    ${policy.color}
                  `}
                />
              </div>

              {/* Policy Details */}

              <div>
                <p
                  className="
                    font-medium
                    text-slate-800
                  "
                >
                  {policy.name}
                </p>

                <p
                  className="
                    mt-1
                    text-sm
                    leading-5
                    text-slate-500
                  "
                >
                  {policy.description}
                </p>
              </div>
            </label>
          );
        })}
      </div>
    </FilterSection>
  );
}
