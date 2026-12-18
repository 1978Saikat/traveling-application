import { facilities } from "@/data/filters";
import FilterSection from "./FilterSection";

export default function FacilitiesFilter({ value = [], onChange }) {
  const handleChange = (facilityName) => {
    const updatedValue = value.includes(facilityName)
      ? value.filter((item) => item !== facilityName)
      : [...value, facilityName];

    onChange(updatedValue);
  };

  return (
    <FilterSection title="Facilities">
      <div className="space-y-3">
        {facilities.map((facility) => {
          const Icon = facility.icon;

          return (
            <label
              key={facility.id}
              className="flex cursor-pointer items-center gap-3 text-sm text-slate-600"
            >
              <input
                type="checkbox"
                checked={value.includes(facility.name)}
                onChange={() => handleChange(facility.name)}
                className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
              />

              <Icon className="text-slate-400" />
              <span>{facility.name}</span>
            </label>
          );
        })}
      </div>
    </FilterSection>
  );
}
