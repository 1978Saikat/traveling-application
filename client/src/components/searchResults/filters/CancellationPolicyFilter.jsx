import { cancellationPolicies } from "@/data/filters";
import FilterSection from "./FilterSection";

export default function CancellationPolicyFilter({ value = [], onChange }) {
  const handleChange = (policyName) => {
    const updatedValue = value.includes(policyName)
      ? value.filter((item) => item !== policyName)
      : [...value, policyName];

    onChange(updatedValue);
  };

  return (
    <FilterSection title="Cancellation Policy">
      <div className="space-y-3">
        {cancellationPolicies.map((policy) => {
          const Icon = policy.icon;

          return (
            <label
              key={policy.id}
              className="flex cursor-pointer items-start gap-3 text-sm"
            >
              <input
                type="checkbox"
                checked={value.includes(policy.name)}
                onChange={() => handleChange(policy.name)}
                className="mt-1 h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
              />

              <span>
                <span className="flex items-center gap-2 font-medium text-slate-700">
                  <Icon className={policy.color} />
                  {policy.name}
                </span>

                <span className="text-xs text-slate-400">
                  {policy.description}
                </span>
              </span>
            </label>
          );
        })}
      </div>
    </FilterSection>
  );
}
