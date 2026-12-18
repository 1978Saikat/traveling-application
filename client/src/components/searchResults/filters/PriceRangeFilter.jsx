import FilterSection from "./FilterSection";

export default function PriceRangeFilter({ maxPrice = 20000, onChange }) {
  return (
    <FilterSection title="Price Range">
      <div className="space-y-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-500">₹2,000</span>
          <span className="font-semibold text-slate-800">
            ₹{Number(maxPrice).toLocaleString("en-IN")}
          </span>
        </div>

        <input
          type="range"
          min="2000"
          max="20000"
          step="500"
          value={maxPrice}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full cursor-pointer accent-sky-600"
        />

        <div className="flex justify-between text-xs text-slate-400">
          <span>₹2,000</span>
          <span>₹20,000+</span>
        </div>
      </div>
    </FilterSection>
  );
}
