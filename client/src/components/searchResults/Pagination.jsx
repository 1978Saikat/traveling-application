import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";

export default function Pagination() {
  return (
    <nav
      className="
        mt-2
        flex
        items-center
        justify-between
        gap-2

        rounded-3xl
        border
        border-gray-200
        bg-white
        p-2
        shadow-sm

        md:flex-row
      "
    >
      {/* Previous */}
      <button
        className="
          flex
          items-center
          gap-2

          rounded-xl
          border
          border-gray-300

          px-3
          py-2

          font-medium
          text-slate-700
          text-xs

          transition

          hover:border-sky-600
          hover:text-sky-600
        "
      >
        <FaChevronLeft />
        <span class="hidden sm:inline">Previous</span>
      </button>

      {/* Page Numbers */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          className="
            flex
            h-8
            w-8
            items-center
            justify-center

            rounded-xl

            bg-sky-600

            font-semibold
            text-white
            text-xs
          "
        >
          1
        </button>

        {[2, 3, 4, 5].map((page) => (
          <button
            key={page}
            className="
              flex
              h-8
              w-8
              items-center
              justify-center

              rounded-xl

              border
              border-gray-300

              font-semibold
              text-xs

              transition

              hover:border-sky-600
              hover:bg-sky-50
              hover:text-sky-600
            "
          >
            {page}
          </button>
        ))}
      </div>

      {/* Next */}
      <button
        className="
          flex
          items-center
          gap-2

          rounded-xl
          bg-sky-600

          px-3
          py-2

          font-medium
          text-white
          text-xs

          transition

          hover:bg-sky-700
        "
      >
        <span class="hidden sm:inline">Next</span>
        <FaChevronRight />
      </button>
    </nav>
  );
}
