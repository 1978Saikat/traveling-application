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
import { FaChevronRight } from "react-icons/fa6";

import StructuredData from "@/components/seo/StructuredData";

/* ==========================================================
   Component
========================================================== */

export default function Breadcrumbs({ items = [], className = "" }) {
  return (
    <>
      {/* ======================================
          Structured Data
      ======================================= */}

      <StructuredData type="Breadcrumb" data={{ items }} />

      {/* ======================================
          Visible Breadcrumb
      ======================================= */}

      <nav aria-label="Breadcrumb" className={`py-4 ${className}`}>
        <ol className="flex flex-wrap items-center gap-2 text-sm">
          {items.map((item, index) => {
            const isLast = index === items.length - 1;

            return (
              <li
                key={item.url || item.name}
                className="flex items-center gap-2"
              >
                {isLast ? (
                  <span
                    className="
                      font-medium
                      text-slate-900
                    "
                    aria-current="page"
                  >
                    {item.name}
                  </span>
                ) : (
                  <Link
                    to={item.url}
                    className="
                      text-slate-500

                      transition
                      duration-200

                      hover:text-sky-600
                    "
                  >
                    {item.name}
                  </Link>
                )}

                {!isLast && (
                  <FaChevronRight
                    className="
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
