/* ==========================================================
   HotelPagination.jsx

   Purpose:
   --------
   Displays pagination controls.

   Displays:
   • Previous Button
   • Page Numbers
   • Next Button

   Future Backend:
   ---------------
   Works with API pagination.

========================================================== */

import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";

export default function HotelPagination({
  currentPage = 1,
  totalPages = 1,
  onPageChange = () => {},
}) {
  if (totalPages <= 1) {
    return null;
  }

  function changePage(page) {
    if (page < 1 || page > totalPages) {
      return;
    }

    onPageChange(page);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  return (
    <section className="py-16">
      <div
        className="
          flex
          flex-wrap
          items-center
          justify-center
          gap-3
        "
      >
        {/* Previous */}

        <button
          type="button"
          disabled={currentPage === 1}
          onClick={() => changePage(currentPage - 1)}
          className="
            flex
            h-11
            w-11
            items-center
            justify-center

            rounded-xl

            border
            border-slate-300

            bg-white

            text-slate-600

            transition

            hover:border-sky-600
            hover:bg-sky-600
            hover:text-white

            disabled:cursor-not-allowed
            disabled:opacity-40
          "
        >
          <FaChevronLeft />
        </button>

        {/* Page Numbers */}

        {Array.from({ length: totalPages }, (_, index) => {
          const page = index + 1;

          return (
            <button
              key={page}
              type="button"
              onClick={() => changePage(page)}
              className={`
                  h-11
                  w-11

                  rounded-xl

                  border

                  font-semibold

                  transition

                  ${
                    currentPage === page
                      ? "border-sky-600 bg-sky-600 text-white"
                      : "border-slate-300 bg-white text-slate-700 hover:border-sky-600 hover:bg-sky-600 hover:text-white"
                  }
                `}
            >
              {page}
            </button>
          );
        })}

        {/* Next */}

        <button
          type="button"
          disabled={currentPage === totalPages}
          onClick={() => changePage(currentPage + 1)}
          className="
            flex
            h-11
            w-11
            items-center
            justify-center

            rounded-xl

            border
            border-slate-300

            bg-white

            text-slate-600

            transition

            hover:border-sky-600
            hover:bg-sky-600
            hover:text-white

            disabled:cursor-not-allowed
            disabled:opacity-40
          "
        >
          <FaChevronRight />
        </button>
      </div>
    </section>
  );
}
