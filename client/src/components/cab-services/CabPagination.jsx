/* ==========================================================
   CabPagination.jsx

   Purpose:
   --------
   Pagination component for the Cab Services page.

   Displays:
   • Previous Button
   • Page Numbers
   • Next Button

   Future Backend:
   ---------------
   Pagination can be handled by the API/MongoDB.

========================================================== */

import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";

export default function CabPagination({
  currentPage = 1,
  totalPages = 1,
  onPageChange,
}) {
  /* ======================================
      Hide pagination for a single page
  ======================================= */

  if (totalPages <= 1) {
    return null;
  }

  /* ======================================
      Change Page
  ======================================= */

  function changePage(page) {
    if (page < 1 || page > totalPages || page === currentPage) {
      return;
    }

    onPageChange?.(page);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  /* ======================================
      Generate Page Numbers
  ======================================= */

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <nav
      className="
        mt-16

        flex
        items-center
        justify-center

        gap-3
      "
      aria-label="Cab Services Pagination"
    >
      {/* Previous */}

      <button
        type="button"
        onClick={() => changePage(currentPage - 1)}
        disabled={currentPage === 1}
        aria-label="Previous page"
        className="
          flex
          h-12
          w-12

          items-center
          justify-center

          rounded-xl

          border
          border-slate-300

          bg-white

          text-slate-700

          transition
          duration-300

          hover:border-sky-600
          hover:bg-sky-600
          hover:text-white

          disabled:cursor-not-allowed
          disabled:opacity-50

          disabled:hover:border-slate-300
          disabled:hover:bg-white
          disabled:hover:text-slate-700
        "
      >
        <FaChevronLeft />
      </button>

      {/* Page Numbers */}

      {pages.map((page) => (
        <button
          key={page}
          type="button"
          onClick={() => changePage(page)}
          aria-current={currentPage === page ? "page" : undefined}
          aria-label={`Go to page ${page}`}
          className={`
            flex
            h-12
            w-12

            items-center
            justify-center

            rounded-xl

            border

            font-semibold

            transition
            duration-300

            ${
              currentPage === page
                ? `
                  border-sky-600
                  bg-sky-600
                  text-white
                `
                : `
                  border-slate-300
                  bg-white
                  text-slate-700

                  hover:border-sky-600
                  hover:bg-sky-600
                  hover:text-white
                `
            }
          `}
        >
          {page}
        </button>
      ))}

      {/* Next */}

      <button
        type="button"
        onClick={() => changePage(currentPage + 1)}
        disabled={currentPage === totalPages}
        aria-label="Next page"
        className="
          flex
          h-12
          w-12

          items-center
          justify-center

          rounded-xl

          border
          border-slate-300

          bg-white

          text-slate-700

          transition
          duration-300

          hover:border-sky-600
          hover:bg-sky-600
          hover:text-white

          disabled:cursor-not-allowed
          disabled:opacity-50

          disabled:hover:border-slate-300
          disabled:hover:bg-white
          disabled:hover:text-slate-700
        "
      >
        <FaChevronRight />
      </button>
    </nav>
  );
}
