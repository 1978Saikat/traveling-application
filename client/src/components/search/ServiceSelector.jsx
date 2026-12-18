import { BuildingOffice2Icon } from "@heroicons/react/24/outline";

export default function ServiceSelector({ value, onChange }) {
  return (
    <div
      className="
        flex items-center gap-4
        border-b border-gray-200
        bg-white px-2 py-2
        transition duration-200 hover:bg-slate-50
        lg:border-b-0 lg:border-r
      "
    >
      <BuildingOffice2Icon className="h-7 w-7 flex-shrink-0 text-gray-500 md:h-6 md:w-6" />

      <div className="min-w-0 flex-1">
        <p className="text-sm text-gray-500">Service</p>

        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="
            mt-1 w-full cursor-pointer
            bg-transparent text-base
            font-semibold text-slate-900
            outline-none md:text-sm
          "
        >
          <option value="all">All Services</option>
          <option value="hotel">Hotels</option>
          <option value="homestay">Homestays</option>
        </select>
      </div>
    </div>
  );
}
