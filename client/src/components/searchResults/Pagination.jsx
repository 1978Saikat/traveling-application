import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";

export default function Pagination() {
  return (
    <nav
      className="
        mt-12
        flex
        flex-col
        items-center
        justify-between
        gap-6

        rounded-3xl
        border
        border-gray-200
        bg-white
        p-6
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

          px-5
          py-3

          font-medium
          text-slate-700

          transition

          hover:border-sky-600
          hover:text-sky-600
        "
      >
        <FaChevronLeft />
        Previous
      </button>

      {/* Page Numbers */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          className="
            flex
            h-11
            w-11
            items-center
            justify-center

            rounded-xl

            bg-sky-600

            font-semibold
            text-white
          "
        >
          1
        </button>

        {[2, 3, 4, 5].map((page) => (
          <button
            key={page}
            className="
              flex
              h-11
              w-11
              items-center
              justify-center

              rounded-xl

              border
              border-gray-300

              font-semibold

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

          px-5
          py-3

          font-medium
          text-white

          transition

          hover:bg-sky-700
        "
      >
        Next
        <FaChevronRight />
      </button>
    </nav>
  );
}
