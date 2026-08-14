/* ==========================================================
   FoodPagination.jsx

   Purpose:
   --------
   Pagination controls for the Food Packages listing.

   Responsibilities:
   • Display previous/next controls
   • Display page numbers
   • Highlight the current page
   • Notify the parent when the page changes

   Parent:
   --------
   FoodPackages.jsx

   Props:
   ------
   currentPage
   totalPages
   onPageChange

   Important:
   ----------
   This component does NOT:
   • calculate filtered packages
   • sort packages
   • slice package data
   • fetch data
   • handle booking

   FoodPackages.jsx owns the pagination data.
========================================================== */

import { FaAngleLeft, FaAngleRight } from "react-icons/fa6";

/* ==========================================================
   Helper: Build Page Numbers
========================================================== */

/*
 * Keeps the pagination compact when there are many pages.
 *
 * Example:
 *
 * 1 2 3 4 5
 *
 * or
 *
 * 1 ... 4 5 6 ... 10
 */

function getPageNumbers(currentPage, totalPages) {
  /* --------------------------------------------------------
     No need for ellipsis when there are few pages.
  -------------------------------------------------------- */

  if (totalPages <= 7) {
    return Array.from(
      {
        length: totalPages,
      },
      (_, index) => index + 1,
    );
  }

  const pages = [];

  /* --------------------------------------------------------
     Always show first page
  -------------------------------------------------------- */

  pages.push(1);

  /* --------------------------------------------------------
     Left ellipsis
  -------------------------------------------------------- */

  if (currentPage > 4) {
    pages.push("left-ellipsis");
  }

  /* --------------------------------------------------------
     Middle pages
  -------------------------------------------------------- */

  const startPage = Math.max(2, currentPage - 1);

  const endPage = Math.min(totalPages - 1, currentPage + 1);

  for (let page = startPage; page <= endPage; page += 1) {
    pages.push(page);
  }

  /* --------------------------------------------------------
     Right ellipsis
  -------------------------------------------------------- */

  if (currentPage < totalPages - 3) {
    pages.push("right-ellipsis");
  }

  /* --------------------------------------------------------
     Always show last page
  -------------------------------------------------------- */

  pages.push(totalPages);

  return pages;
}

/* ==========================================================
   FoodPagination Component
========================================================== */

export default function FoodPagination({
  currentPage = 1,
  totalPages = 1,
  onPageChange,
}) {
  /* --------------------------------------------------------
     Normalize values
  -------------------------------------------------------- */

  const safeTotalPages = Math.max(1, Number(totalPages) || 1);

  const safeCurrentPage = Math.min(
    Math.max(1, Number(currentPage) || 1),
    safeTotalPages,
  );

  /* --------------------------------------------------------
     Don't display pagination when only one page exists
  -------------------------------------------------------- */

  if (safeTotalPages <= 1) {
    return null;
  }

  /* --------------------------------------------------------
     Page Numbers
  -------------------------------------------------------- */

  const pageNumbers = getPageNumbers(safeCurrentPage, safeTotalPages);

  /* --------------------------------------------------------
     Page Change
  -------------------------------------------------------- */

  function changePage(page) {
    if (page < 1 || page > safeTotalPages || page === safeCurrentPage) {
      return;
    }

    onPageChange?.(page);
  }

  return (
    <nav
      aria-label="Food packages pagination"
      className="
        mt-10

        flex
        flex-col
        items-center
        gap-4

        sm:flex-row
        sm:justify-between
      "
    >
      {/* ==================================================
          Page Information
      ================================================== */}

      <p
        className="
          text-sm

          text-slate-500
        "
      >
        Page{" "}
        <span
          className="
            font-semibold

            text-slate-700
          "
        >
          {safeCurrentPage}
        </span>{" "}
        of{" "}
        <span
          className="
            font-semibold

            text-slate-700
          "
        >
          {safeTotalPages}
        </span>
      </p>

      {/* ==================================================
          Controls
      ================================================== */}

      <div
        className="
          flex
          items-center
          gap-1.5
        "
      >
        {/* ------------------------------------------------
            Previous
        ------------------------------------------------- */}

        <button
          type="button"
          onClick={() => changePage(safeCurrentPage - 1)}
          disabled={safeCurrentPage === 1}
          aria-label="Previous page"
          className="
            inline-flex
            h-10
            w-10

            items-center
            justify-center

            rounded-lg

            border
            border-slate-200

            bg-white

            text-slate-600

            transition

            hover:border-orange-300
            hover:text-orange-600

            disabled:cursor-not-allowed
            disabled:opacity-40
            disabled:hover:border-slate-200
            disabled:hover:text-slate-600

            focus:outline-none

            focus:ring-2
            focus:ring-orange-100
          "
        >
          <FaAngleLeft />
        </button>

        {/* ------------------------------------------------
            Page Numbers
        ------------------------------------------------- */}

        {pageNumbers.map((page) => {
          /* --------------------------------------------
               Ellipsis
            --------------------------------------------- */

          if (typeof page !== "number") {
            return (
              <span
                key={page}
                aria-hidden="true"
                className="
                    inline-flex
                    h-10
                    w-8

                    items-center
                    justify-center

                    text-sm

                    text-slate-400
                  "
              >
                ...
              </span>
            );
          }

          /* --------------------------------------------
               Page Button
            --------------------------------------------- */

          const isActive = page === safeCurrentPage;

          return (
            <button
              key={page}
              type="button"
              onClick={() => changePage(page)}
              aria-label={`Go to page ${page}`}
              aria-current={isActive ? "page" : undefined}
              className={`
                  inline-flex
                  h-10
                  min-w-10

                  items-center
                  justify-center

                  rounded-lg

                  px-3

                  text-sm
                  font-semibold

                  transition

                  focus:outline-none

                  focus:ring-2
                  focus:ring-orange-100

                  ${
                    isActive
                      ? `
                        bg-orange-600
                        text-white
                        shadow-sm
                      `
                      : `
                        border
                        border-slate-200
                        bg-white
                        text-slate-600

                        hover:border-orange-300
                        hover:text-orange-600
                      `
                  }
                `}
            >
              {page}
            </button>
          );
        })}

        {/* ------------------------------------------------
            Next
        ------------------------------------------------- */}

        <button
          type="button"
          onClick={() => changePage(safeCurrentPage + 1)}
          disabled={safeCurrentPage === safeTotalPages}
          aria-label="Next page"
          className="
            inline-flex
            h-10
            w-10

            items-center
            justify-center

            rounded-lg

            border
            border-slate-200

            bg-white

            text-slate-600

            transition

            hover:border-orange-300
            hover:text-orange-600

            disabled:cursor-not-allowed
            disabled:opacity-40
            disabled:hover:border-slate-200
            disabled:hover:text-slate-600

            focus:outline-none

            focus:ring-2
            focus:ring-orange-100
          "
        >
          <FaAngleRight />
        </button>
      </div>
    </nav>
  );
}
