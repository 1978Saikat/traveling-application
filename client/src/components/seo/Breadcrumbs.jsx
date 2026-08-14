/* ==========================================================
   Breadcrumbs.jsx

   Purpose:
   --------
   Displays navigation breadcrumbs and generates
   Breadcrumb Schema for SEO.

   Used By:
   --------
   • About
   • Hotels
   • Homestays
   • Hotel Details
   • FAQ
   • Contact
   • Refund Policy
   • Privacy Policy
   • Terms & Conditions
   • Traveler Stories

   Benefits:
   ---------
   • Better Navigation
   • Better UX
   • Google Breadcrumb Rich Results
   • Backend Ready
   • Reusable

========================================================== */
import { Link } from "react-router-dom";
import { FaHouse, FaChevronRight } from "react-icons/fa6";

import StructuredData from "@/components/seo/StructuredData";

/* ==========================================================
   BREADCRUMBS COMPONENT

   Purpose:
   --------
   Displays the visible breadcrumb navigation used
   throughout the application.

   Responsibilities:
   • Display breadcrumb items
   • Provide navigation links
   • Highlight the current page
   • Generate breadcrumb structured data

   Expected item structure:

   {
     name: "Home",
     url: "/",
   }

   The last breadcrumb item represents the
   current page and does not need to be clickable.
========================================================== */

export default function Breadcrumbs({ items = [], className = "" }) {
  /* ========================================================
     SAFETY CHECK

     If no breadcrumb items are supplied, there is nothing
     to render.
  ======================================================== */

  if (!Array.isArray(items) || items.length === 0) {
    return null;
  }

  return (
    <>
      {/* ==================================================
          BREADCRUMB STRUCTURED DATA

          This creates BreadcrumbList structured data for
          search engines.

          The visible breadcrumb and structured data use
          the same `items` source.
      ================================================== */}

      <StructuredData
        type="Breadcrumb"
        data={{
          items,
        }}
      />

      {/* ==================================================
          VISIBLE BREADCRUMB

          The outer container controls the page width.

          Individual breadcrumb items remain in a single
          horizontal row on smaller screens.
      ================================================== */}

      <nav
        aria-label="Breadcrumb"
        className={`
          mx-auto
          max-w-7xl
          px-0
          py-0

          sm:px-6
          lg:px-8

          ${className}
        `}
      >
        <ol
          className="
            flex
            min-w-0
            items-center
            gap-2

            overflow-x-auto
            whitespace-nowrap

            text-sm
          "
        >
          {items.map((item, index) => {
            /* ----------------------------------------------
               Determine whether this is the current page.
            ---------------------------------------------- */

            const isLast = index === items.length - 1;

            /* ----------------------------------------------
               Home breadcrumb

               We display a home icon only for the first
               breadcrumb item when it represents Home.
            ---------------------------------------------- */

            const isHome = index === 0 && item.name?.toLowerCase() === "home";

            return (
              <li
                key={`${item.url ?? "current"}-${item.name}-${index}`}
                className="
                  flex
                  shrink-0
                  items-center
                  gap-2
                "
              >
                {/* ==========================================
                    BREADCRUMB ITEM
                =========================================== */}

                {isLast ? (
                  /* ------------------------------------------
                     Current page

                     The current page is not a link.
                  ------------------------------------------ */

                  <span
                    aria-current="page"
                    className="
                      flex
                      items-center
                      gap-2

                      font-semibold
                      text-slate-900
                    "
                  >
                    {isHome && (
                      <FaHouse aria-hidden="true" className="text-sky-600" />
                    )}

                    {item.name}
                  </span>
                ) : (
                  /* ------------------------------------------
                     Previous page

                     Previous breadcrumb items are clickable.
                  ------------------------------------------ */

                  <Link
                    to={item.url || "#"}
                    className="
                      flex
                      items-center
                      gap-2

                      font-medium
                      text-slate-500

                      transition-colors
                      duration-200

                      hover:text-sky-600
                    "
                  >
                    {isHome && (
                      <FaHouse aria-hidden="true" className="text-sky-600" />
                    )}

                    {item.name}
                  </Link>
                )}

                {/* ==========================================
                    SEPARATOR

                    The separator is displayed between
                    breadcrumb items, never after the
                    current page.
                =========================================== */}

                {!isLast && (
                  <FaChevronRight
                    aria-hidden="true"
                    className="
                      shrink-0
                      text-xs
                      text-slate-400
                    "
                  />
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}