import { FaCheck, FaXmark } from "react-icons/fa6";

const sortOptions = [
  { label: "Recommended", value: "recommended" },
  { label: "Price: Low to High", value: "price-low" },
  { label: "Price: High to Low", value: "price-high" },
  { label: "Highest Rated", value: "rating" },
  { label: "Most Reviewed", value: "reviews" },
  { label: "Best Discount", value: "discount" },
  { label: "Newest First", value: "newest" },
];

export default function SortDrawer({
  isOpen,
  onClose,
  sortBy = "recommended",
  onSortChange,
}) {
  if (!isOpen) return null;

  const handleSortChange = (value) => {
    onSortChange(value);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50">
      {/* Overlay */}

      <div className="absolute inset-0 bg-black/50" onClick={onClose} />

      {/* Drawer */}

      <div className="absolute bottom-0 left-0 w-full rounded-t-3xl bg-white p-5 shadow-xl animate-in slide-in-from-bottom duration-300">
        {/* Header */}

        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">Sort Properties</h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close sorting options"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition hover:bg-slate-200"
          >
            <FaXmark />
          </button>
        </div>

        {/* Sorting Options */}

        <div className="space-y-1">
          {sortOptions.map((option) => {
            const isSelected = sortBy === option.value;

            return (
              <button
                key={option.value}
                type="button"
                onClick={() => handleSortChange(option.value)}
                className={`flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-left text-sm transition ${
                  isSelected
                    ? "bg-sky-50 font-semibold text-sky-700"
                    : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                <span>{option.label}</span>

                {isSelected && <FaCheck className="text-sky-600" />}
              </button>
            );
          })}
        </div>

        {/* Bottom Spacing */}

        <div className="h-3" />
      </div>
    </div>
  );
}
