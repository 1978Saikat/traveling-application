import { starRatings } from "@/data/filters";
import FilterSection from "./FilterSection";

export default function StarRatingFilter({ value = [], onChange }) {
  const handleChange = (rating) => {
    const updatedValue = value.includes(rating)
      ? value.filter((item) => item !== rating)
      : [...value, rating];

    onChange(updatedValue);
  };

  return (
    <FilterSection title="Star Rating">
      <div className="space-y-3">
        {starRatings.map((rating) => (
          <label
            key={rating.id}
            className="flex cursor-pointer items-center gap-3 text-sm text-slate-600"
          >
            <input
              type="checkbox"
              checked={value.includes(rating.id)}
              onChange={() => handleChange(rating.id)}
              className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
            />
            <span>{rating.label}</span>
          </label>
        ))}
      </div>
    </FilterSection>
  );
}
