import { Link } from "react-router-dom";
import { FaHouse, FaChevronRight } from "react-icons/fa6";

export default function Breadcrumb({ items = [] }) {
  if (!items.length) return null;

  return (
    <nav aria-label="Breadcrumb">
      <ol
        className="
          flex
          items-center
          gap-2
          overflow-x-auto
          whitespace-nowrap
          rounded-2xl
          border
          border-gray-200
          bg-white
          px-5
          py-3
          shadow-sm
        "
      >
        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <li key={`${item.label}-${index}`} className="flex items-center">
              {index !== 0 && (
                <FaChevronRight
                  className="
                    mx-3
                    text-xs
                    text-gray-400
                    shrink-0
                  "
                />
              )}

              {isLast ? (
                <span
                  className="
                    font-semibold
                    text-slate-900
                  "
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  to={item.href}
                  className="
                    flex
                    items-center
                    gap-2

                    text-gray-500

                    transition

                    hover:text-sky-600
                  "
                >
                  {index === 0 && <FaHouse className="text-sm" />}

                  <span>{item.label}</span>
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
