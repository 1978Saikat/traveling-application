import { FaArrowDownWideShort, FaXmark, FaCheck } from "react-icons/fa6";

const sortOptions = [
  "Recommended",
  "Price: Low to High",
  "Price: High to Low",
  "Highest Rated",
  "Most Reviewed",
  "Best Discount",
  "Newest",
];

export default function SortDrawer({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="
          fixed
          inset-0
          z-[100]
          bg-black/50
          backdrop-blur-sm
          lg:hidden
        "
      />

      {/* Drawer */}
      <div
        className="
          fixed
          bottom-0
          left-0
          right-0
          z-[110]

          rounded-t-[32px]

          bg-white

          shadow-2xl

          lg:hidden
        "
      >
        {/* Header */}
        <div
          className="
            flex
            items-center
            justify-between

            border-b
            border-gray-200

            px-6
            py-5
          "
        >
          <div className="flex items-center gap-3">
            <FaArrowDownWideShort className="text-xl text-sky-600" />

            <h2 className="text-2xl font-bold text-slate-900">Sort Results</h2>
          </div>

          <button
            onClick={onClose}
            className="
              flex
              h-10
              w-10
              items-center
              justify-center

              rounded-full

              bg-slate-100

              transition

              hover:bg-slate-200
            "
          >
            <FaXmark />
          </button>
        </div>

        {/* Options */}
        <div className="max-h-[60vh] overflow-y-auto p-6">
          {sortOptions.map((option, index) => (
            <button
              key={option}
              className={`
                flex
                w-full
                items-center
                justify-between

                rounded-xl

                px-5
                py-4

                text-left

                transition

                ${index === 0 ? "bg-sky-50 text-sky-700" : "hover:bg-slate-50"}
              `}
            >
              <span className="font-medium">{option}</span>

              {index === 0 && <FaCheck className="text-sky-600" />}
            </button>
          ))}
        </div>

        {/* Footer */}
        <div
          className="
            border-t
            border-gray-200

            p-5
          "
        >
          <button
            onClick={onClose}
            className="
              w-full

              rounded-xl

              bg-sky-600

              py-3

              font-semibold

              text-white

              transition

              hover:bg-sky-700
            "
          >
            Apply Sorting
          </button>
        </div>
      </div>
    </>
  );
}
