import { FaArrowDownWideShort, FaXmark } from "react-icons/fa6";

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
        "
      />

      {/* Drawer */}
      <div
        className="
          fixed
          bottom-0
          inset-x-0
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

            px-6
            py-5
          "
        >
          <div className="flex items-center gap-3">
            <FaArrowDownWideShort className="text-sky-600 text-xl" />

            <h2 className="text-2xl font-bold">Sort Results</h2>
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

              hover:bg-slate-200
            "
          >
            <FaXmark />
          </button>
        </div>

        {/* Options */}
        <div className="p-6 space-y-3">
          {sortOptions.map((option) => (
            <button
              key={option}
              className="
                w-full

                rounded-xl

                border

                border-gray-200

                px-5
                py-4

                text-left

                transition

                hover:border-sky-600
                hover:bg-sky-50
              "
            >
              {option}
            </button>
          ))}
        </div>

        {/* Footer */}
        <div className="border-t p-5">
          <button
            onClick={onClose}
            className="
              w-full

              rounded-xl

              bg-sky-600

              py-3

              font-semibold

              text-white

              hover:bg-sky-700
            "
          >
            Apply
          </button>
        </div>
      </div>
    </>
  );
}
