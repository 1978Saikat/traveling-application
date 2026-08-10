/* ==========================================================
   HomestayPagination.jsx

   Purpose:
   --------
   Pagination component for the Homestays page.

   Displays:
   • Previous Button
   • Page Numbers
   • Next Button

   Future Backend:
   ---------------
   Pagination will be driven by API.

========================================================== */

import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";

export default function HomestayPagination({
  currentPage = 1,
  totalPages = 1,
  onPageChange,
}) {
  /* ======================================
      Don't render if only one page
  ======================================= */

  if (totalPages <= 1) {
    return null;
  }

  /* ======================================
      Handlers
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
      Generate Pages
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
      aria-label="Homestay Pagination"
    >
      {/* Previous */}

      <button
        type="button"
        onClick={() => changePage(currentPage - 1)}
        disabled={currentPage === 1}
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

          hover:border-emerald-600
          hover:bg-emerald-600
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
                  border-emerald-600
                  bg-emerald-600
                  text-white
                `
                : `
                  border-slate-300
                  bg-white
                  text-slate-700

                  hover:border-emerald-600
                  hover:bg-emerald-600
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

          hover:border-emerald-600
          hover:bg-emerald-600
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
