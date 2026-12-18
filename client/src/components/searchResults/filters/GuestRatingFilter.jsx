import { guestRatings } from "@/data/filters";
import FilterSection from "./FilterSection";

export default function GuestRatingFilter({ value = [], onChange }) {
  const handleChange = (rating) => {
    const updatedValue = value.includes(rating)
      ? value.filter((item) => item !== rating)
      : [...value, rating];

    onChange(updatedValue);
  };

  return (
    <FilterSection title="Guest Rating">
      <div className="space-y-3">
        {guestRatings.map((rating) => (
          <label
            key={rating.id}
            className="flex cursor-pointer items-start gap-3 text-sm"
          >
            <input
              type="checkbox"
              checked={value.includes(rating.id)}
              onChange={() => handleChange(rating.id)}
              className="mt-1 h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
            />

            <span>
              <span className="block font-medium text-slate-700">
                {rating.label}
              </span>
              <span className="text-xs text-slate-400">
                {rating.description}
              </span>
            </span>
          </label>
        ))}
      </div>
    </FilterSection>
  );
}
