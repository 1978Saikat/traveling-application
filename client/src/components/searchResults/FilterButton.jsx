import { FaFilter, FaArrowDownWideShort } from "react-icons/fa6";

export default function FilterButton({ onFilterClick, onSortClick }) {
  return (
    <div
      className="
        mb-6
        flex
        gap-4

        lg:hidden
      "
    >
      {/* Filters */}
      <button
        onClick={onFilterClick}
        className="
          flex-1

          rounded-2xl
          border
          border-gray-200

          bg-white

          px-5
          py-4

          shadow-sm

          transition

          hover:border-sky-600
          hover:text-sky-600
        "
      >
        <div className="flex items-center justify-center gap-3">
          <FaFilter className="text-lg" />

          <span className="font-semibold">Filters</span>
        </div>
      </button>

      {/* Sort */}
      <button
        onClick={onSortClick}
        className="
          flex-1

          rounded-2xl
          border
          border-gray-200

          bg-white

          px-5
          py-4

          shadow-sm

          transition

          hover:border-sky-600
          hover:text-sky-600
        "
      >
        <div className="flex items-center justify-center gap-3">
          <FaArrowDownWideShort className="text-lg" />

          <span className="font-semibold">Sort</span>
        </div>
      </button>
    </div>
  );
}
