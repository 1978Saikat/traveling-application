import { propertyTypes } from "@/data/filters";
import FilterSection from "./FilterSection";

export default function PropertyTypeFilter({ value = [], onChange }) {
  const handleChange = (typeName) => {
    const updatedValue = value.includes(typeName)
      ? value.filter((item) => item !== typeName)
      : [...value, typeName];

    onChange(updatedValue);
  };

  return (
    <FilterSection title="Property Type">
      <div className="space-y-3">
        {propertyTypes.map((type) => (
          <label
            key={type.id}
            className="flex cursor-pointer items-center gap-3 text-sm text-slate-600"
          >
            <input
              type="checkbox"
              checked={value.includes(type.name)}
              onChange={() => handleChange(type.name)}
              className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
            />
            {type.name}
          </label>
        ))}
      </div>
    </FilterSection>
  );
}
