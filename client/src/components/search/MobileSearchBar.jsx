import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { AdjustmentsHorizontalIcon } from "@heroicons/react/24/outline";

export default function MobileSearchBar({ onFilterClick }) {
  return (
    <div className="xl:hidden">
      {/* Destination Card */}
      <div
        className="
          overflow-hidden
          rounded-2xl
          bg-white
          shadow-2xl
        "
      >
        <div
          className="
            flex
            items-center
            gap-4
            border-b
            border-gray-200
            px-5
            py-5
          "
        >
          <div className="flex-1">
            <p className="text-sm text-gray-500">Destination</p>

            <p className="mt-1 text-lg font-semibold text-slate-900">
              Where are you going?
            </p>
          </div>
        </div>

        {/* Buttons */}
        <div className="grid grid-cols-2">
          <button
            className="
              flex
              items-center
              justify-center
              gap-2

              border-r
              border-gray-200

              py-4

              font-semibold
              text-slate-800

              transition
              hover:bg-slate-50
            "
          >
            <MagnifyingGlassIcon className="h-5 w-5" />
            Search
          </button>

          <button
            onClick={onFilterClick}
            className="
              flex
              items-center
              justify-center
              gap-2

              bg-sky-600

              py-4

              font-semibold
              text-white

              transition
              hover:bg-sky-700
            "
          >
            <AdjustmentsHorizontalIcon className="h-5 w-5" />
            Filters
          </button>
        </div>
      </div>
    </div>
  );
}
