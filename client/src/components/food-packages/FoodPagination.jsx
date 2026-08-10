/* ==========================================================
   FoodPagination.jsx

   Purpose:
   --------
   Pagination controls for Food Packages.

   Props:
   ------
   currentPage
   totalPages
   onPageChange

   The parent page is responsible for deciding which
   food packages belong to the selected page.

========================================================== */

import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";

export default function FoodPagination({
  currentPage = 1,
  totalPages = 1,
  onPageChange,
}) {
  /* ======================================
      Don't render when pagination isn't
      required
  ======================================= */

  if (totalPages <= 1) {
    return null;
  }

  /* ======================================
      Page Change
  ======================================= */

  function handlePageChange(page) {
    if (page < 1 || page > totalPages || page === currentPage) {
      return;
    }

    onPageChange?.(page);
  }

  /* ======================================
      Generate Page Numbers
  ======================================= */

  function getPageNumbers() {
    const pages = [];

    /*
      Keep the pagination compact when
      there are many pages.
    */

    if (totalPages <= 5) {
      for (let page = 1; page <= totalPages; page += 1) {
        pages.push(page);
      }

      return pages;
    }

    pages.push(1);

    if (currentPage > 3) {
      pages.push("...");
    }

    const startPage = Math.max(2, currentPage - 1);

    const endPage = Math.min(totalPages - 1, currentPage + 1);

    for (let page = startPage; page <= endPage; page += 1) {
      pages.push(page);
    }

    if (currentPage < totalPages - 2) {
      pages.push("...");
    }

    pages.push(totalPages);

    return pages;
  }

  const pageNumbers = getPageNumbers();

  return (
    <nav
      aria-label="Food package pagination"
      className="
        mt-12

        flex
        items-center
        justify-center

        gap-2
      "
    >
      {/* ======================================
          Previous Button
      ======================================= */}

      <button
        type="button"
        onClick={() => handlePageChange(currentPage - 1)}
        disabled={currentPage === 1}
        aria-label="Go to previous page"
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

          text-slate-700

          transition

          hover:border-orange-500
          hover:text-orange-600

          disabled:cursor-not-allowed
          disabled:opacity-40
          disabled:hover:border-slate-300
          disabled:hover:text-slate-700
        "
      >
        <FaChevronLeft />
      </button>

      {/* ======================================
          Page Numbers
      ======================================= */}

      <div
        className="
          flex
          items-center

          gap-2
        "
      >
        {pageNumbers.map((page, index) => {
          /* Ellipsis */

          if (page === "...") {
            return (
              <span
                key={`ellipsis-${index}`}
                className="
                    flex
                    h-11
                    min-w-8

                    items-center
                    justify-center

                    px-1

                    text-slate-400
                  "
                aria-hidden="true"
              >
                ...
              </span>
            );
          }

          /* Page Button */

          const isActive = page === currentPage;

          return (
            <button
              key={page}
              type="button"
              onClick={() => handlePageChange(page)}
              aria-label={`Go to page ${page}`}
              aria-current={isActive ? "page" : undefined}
              className={`
                  flex
                  h-11
                  min-w-11

                  items-center
                  justify-center

                  rounded-xl

                  border

                  px-3

                  font-semibold

                  transition

                  ${
                    isActive
                      ? "border-orange-600 bg-orange-600 text-white shadow-md"
                      : "border-slate-300 bg-white text-slate-700 hover:border-orange-500 hover:text-orange-600"
                  }
                `}
            >
              {page}
            </button>
          );
        })}
      </div>

      {/* ======================================
          Next Button
      ======================================= */}

      <button
        type="button"
        onClick={() => handlePageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        aria-label="Go to next page"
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

          text-slate-700

          transition

          hover:border-orange-500
          hover:text-orange-600

          disabled:cursor-not-allowed
          disabled:opacity-40
          disabled:hover:border-slate-300
          disabled:hover:text-slate-700
        "
      >
        <FaChevronRight />
      </button>
    </nav>
  );
}
