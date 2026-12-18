import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { AdjustmentsHorizontalIcon } from "@heroicons/react/24/outline";

export default function MobileSearchBar({
  values,
  onSearchClick,
  onFilterClick,
}) {
  return (
    <div className="xl:hidden">
      <div className="overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div className="border-b border-gray-200 px-5 py-5">
          <p className="text-sm text-gray-500">Destination</p>

          <p className="mt-1 text-lg font-semibold text-slate-900">
            {values.destination || "Where are you going?"}
          </p>

          <p className="mt-2 text-sm text-gray-500">
            {values.checkIn || "Check-in"} • {values.checkOut || "Check-out"}
          </p>

          <p className="mt-1 text-sm text-gray-500">
            {values.adults} Adults • {values.children} Children • {values.rooms}{" "}
            Rooms
          </p>
        </div>

        <div className="grid grid-cols-2">
          <button
            type="button"
            onClick={onSearchClick}
            className="flex items-center justify-center gap-2 border-r border-gray-200 py-4 font-semibold text-slate-800 transition hover:bg-slate-50"
          >
            <MagnifyingGlassIcon className="h-5 w-5" />
            Search
          </button>

          <button
            type="button"
            onClick={onFilterClick}
            className="flex items-center justify-center gap-2 bg-sky-600 py-4 font-semibold text-white transition hover:bg-sky-700"
          >
            <AdjustmentsHorizontalIcon className="h-5 w-5" />
            Modify Search
          </button>
        </div>
      </div>
    </div>
  );
}
