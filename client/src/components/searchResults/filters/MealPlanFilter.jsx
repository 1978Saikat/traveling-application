/* ==========================================================
   MealPlanFilter.jsx

   Purpose:
   --------
   Displays the Meal Plan filter used in the
   Search page.

   Used By:
   --------
   • FilterSidebar
   • FilterDrawer

========================================================== */
import FilterSection from "./FilterSection";
import { mealPlans } from "@/data/filters";

export default function MealPlanFilter() {
  return (
    <FilterSection title="Meal Plan">

      {/* ======================================
          Meal Plan List
      ======================================= */}

      <div className="mt-5">
        {mealPlans.map((meal) => {
          const Icon = meal.icon;

          return (
            <label
              key={meal.id}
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
                value={meal.id}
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
                  bg-sky-100
                "
              >
                <Icon
                  className="
                    text-lg
                    text-sky-600
                  "
                />
              </div>

              {/* Meal Details */}

              <div>
                <p
                  className="
                    font-medium
                    text-slate-800
                  "
                >
                  {meal.name}
                </p>

                <p
                  className="
                    mt-1
                    text-sm
                    leading-5
                    text-slate-500
                  "
                >
                  {meal.description}
                </p>
              </div>
            </label>
          );
        })}
      </div>
    </FilterSection>
  );
}
