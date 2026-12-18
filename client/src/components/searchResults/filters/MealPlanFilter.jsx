import { mealPlans } from "@/data/filters";
import FilterSection from "./FilterSection";

export default function MealPlanFilter({ value = [], onChange }) {
  const handleChange = (mealName) => {
    const updatedValue = value.includes(mealName)
      ? value.filter((item) => item !== mealName)
      : [...value, mealName];

    onChange(updatedValue);
  };

  return (
    <FilterSection title="Meal Plans">
      <div className="space-y-3">
        {mealPlans.map((meal) => {
          const Icon = meal.icon;

          return (
            <label
              key={meal.id}
              className="flex cursor-pointer items-start gap-3 text-sm"
            >
              <input
                type="checkbox"
                checked={value.includes(meal.name)}
                onChange={() => handleChange(meal.name)}
                className="mt-1 h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
              />

              <span>
                <span className="flex items-center gap-2 font-medium text-slate-700">
                  <Icon className="text-slate-400" />
                  {meal.name}
                </span>
                <span className="text-xs text-slate-400">
                  {meal.description}
                </span>
              </span>
            </label>
          );
        })}
      </div>
    </FilterSection>
  );
}
