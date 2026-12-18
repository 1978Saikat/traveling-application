/* ==========================================================
   Pagination.jsx

   Purpose:
   --------
   Single reusable pagination component shared across all
   listing and search pages (Search, Hotels, Homestays,
   Cab Services, Food Packages).
========================================================== */

import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";

const VARIANT_CLASSES = {
  sky: {
    active: "border-sky-600 bg-sky-600 text-white shadow-sm",
    hover: "hover:border-sky-600 hover:bg-sky-600 hover:text-white",
    focus: "focus:ring-sky-200",
  },
  emerald: {
    active: "border-emerald-600 bg-emerald-600 text-white shadow-sm",
    hover: "hover:border-emerald-600 hover:bg-emerald-600 hover:text-white",
    focus: "focus:ring-emerald-200",
  },
  orange: {
    active: "border-orange-600 bg-orange-600 text-white shadow-sm",
    hover: "hover:border-orange-600 hover:bg-orange-600 hover:text-white",
    focus: "focus:ring-orange-200",
  },
};

function getPageNumbers(currentPage, totalPages) {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  if (currentPage <= 4) {
    return [1, 2, 3, 4, 5, "right-ellipsis", totalPages];
  }

  if (currentPage >= totalPages - 3) {
    return [
      1,
      "left-ellipsis",
      totalPages - 4,
      totalPages - 3,
      totalPages - 2,
      totalPages - 1,
      totalPages,
    ];
  }

  return [
    1,
    "left-ellipsis",
    currentPage - 1,
    currentPage,
    currentPage + 1,
    "right-ellipsis",
    totalPages,
  ];
}

export default function Pagination({
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  variant = "sky",
  scrollToTop = true,
  showPageInfo = false,
  ariaLabel = "Pagination",
  className = "",
}) {
  const safeTotalPages = Math.max(1, Number(totalPages) || 1);
  const safeCurrentPage = Math.min(
    Math.max(1, Number(currentPage) || 1),
    safeTotalPages,
  );

  if (safeTotalPages <= 1) {
    return null;
  }

  const theme = VARIANT_CLASSES[variant] || VARIANT_CLASSES.sky;
  const pageNumbers = getPageNumbers(safeCurrentPage, safeTotalPages);

  function changePage(page) {
    if (page < 1 || page > safeTotalPages || page === safeCurrentPage) {
      return;
    }

    onPageChange?.(page);

    if (scrollToTop) {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  }

  const navButtonClass = `
    flex
    h-10
    w-10
    sm:h-11
    sm:w-11
    items-center
    justify-center
    rounded-xl
    border
    border-slate-300
    bg-white
    text-slate-700
    transition
    duration-200
    ${theme.hover}
    focus:outline-none
    focus:ring-2
    ${theme.focus}
    disabled:cursor-not-allowed
    disabled:opacity-40
    disabled:hover:border-slate-300
    disabled:hover:bg-white
    disabled:hover:text-slate-700
  `;

  return (
    <nav
      aria-label={ariaLabel}
      className={`mt-10 flex flex-col items-center gap-4 ${
        showPageInfo ? "sm:flex-row sm:justify-between" : "justify-center"
      } ${className}`}
    >
      {showPageInfo && (
        <p className="text-sm text-slate-500">
          Page{" "}
          <span className="font-semibold text-slate-700">{safeCurrentPage}</span>{" "}
          of{" "}
          <span className="font-semibold text-slate-700">{safeTotalPages}</span>
        </p>
      )}

      <div className="flex flex-wrap items-center justify-center gap-2">
        {/* Previous */}
        <button
          type="button"
          onClick={() => changePage(safeCurrentPage - 1)}
          disabled={safeCurrentPage === 1}
          aria-label="Previous page"
          className={navButtonClass}
        >
          <FaChevronLeft className="text-xs sm:text-sm" />
        </button>

        {/* Page Numbers */}
        {pageNumbers.map((page) => {
          if (typeof page !== "number") {
            return (
              <span
                key={page}
                aria-hidden="true"
                className="flex h-10 w-8 items-center justify-center text-sm text-slate-400 sm:h-11"
              >
                ...
              </span>
            );
          }

          const isActive = page === safeCurrentPage;

          return (
            <button
              key={page}
              type="button"
              onClick={() => changePage(page)}
              aria-label={`Go to page ${page}`}
              aria-current={isActive ? "page" : undefined}
              className={`flex h-10 min-w-10 items-center justify-center rounded-xl border px-3 text-sm font-semibold transition duration-200 focus:outline-none focus:ring-2 sm:h-11 sm:min-w-11 ${theme.focus} ${
                isActive
                  ? theme.active
                  : `border-slate-300 bg-white text-slate-700 ${theme.hover}`
              }`}
            >
              {page}
            </button>
          );
        })}

        {/* Next */}
        <button
          type="button"
          onClick={() => changePage(safeCurrentPage + 1)}
          disabled={safeCurrentPage === safeTotalPages}
          aria-label="Next page"
          className={navButtonClass}
        >
          <FaChevronRight className="text-xs sm:text-sm" />
        </button>
      </div>
    </nav>
  );
}
