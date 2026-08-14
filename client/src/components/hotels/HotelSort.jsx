/* ==========================================================
   HotelSort.jsx

   Purpose:
   --------
   Controls hotel sorting and view mode.

   Displays:
   • Total Hotels
   • Sort Dropdown
   • Grid/List View Toggle

   Future Backend:
   ---------------
   Sort option and view mode can be connected
   directly to API queries.

========================================================== */

import { useState } from "react";

import { FaArrowDownShortWide, FaGrip, FaList } from "react-icons/fa6";

export default function HotelSort() {
  const [sortBy, setSortBy] = useState("recommended");

  const [viewMode, setViewMode] = useState("grid");

  function handleSort(event) {
    const value = event.target.value;

    setSortBy(value);

    console.log("Sort:", value);

    /*
      Future Backend

      axios.get("/api/hotels", {
        params: {
          sort: value,
        },
      });

    */
  }

  return (
    <section
      className="
        rounded-3xl

        border
        border-slate-200

        bg-white

        p-5

        shadow-sm
      "
    >
      <div
        className="
          flex
          flex-col

          gap-5

          lg:flex-row
          lg:items-center
          lg:justify-between
        "
      >
        {/* ===============================
            Left Side
        ================================ */}

        <div>
          <h2
            className="
              text-2xl
              font-bold

              text-slate-900
            "
          >
            Hotels
          </h2>

          <p
            className="
              mt-1

              text-sm

              text-slate-500
            "
          >
            Showing
            <span className="font-semibold text-slate-800"> 6</span> properties
          </p>
        </div>

        {/* ===============================
            Right Side
        ================================ */}

        <div
          className="
            flex
            flex-wrap

            items-center

            gap-4
          "
        >
          {/* Sort */}

          <div
            className="
              flex
              items-center

              gap-3
            "
          >
            <FaArrowDownShortWide
              className="
                text-sky-600
                text-xl
              "
            />

            <label
              htmlFor="homestay-sort"
              className="
                font-medium

                text-slate-700
              "
            >
            </label>

            <select
              value={sortBy}
              onChange={handleSort}
              className="
                rounded-xl
                w-full

                border
                border-slate-300

                bg-white

                px-4
                py-2

                outline-none

                transition

                focus:border-sky-500
              "
            >
              <option value="recommended">Recommended</option>

              <option value="price-low-high">Price: Low to High</option>

              <option value="price-high-low">Price: High to Low</option>

              <option value="rating">Guest Rating</option>

              <option value="stars">Star Rating</option>

              <option value="popular">Most Popular</option>

              <option value="newest">Newest</option>
            </select>
          </div>

          {/* View Toggle */}

          <div
            className="
              flex

              overflow-hidden

              rounded-xl

              border
              border-slate-300

              hidden
            "
          >
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              className={`
                px-4
                py-2

                transition

                

                ${
                  viewMode === "grid"
                    ? "bg-sky-600 text-white"
                    : "bg-white text-slate-600 hover:bg-slate-100"
                }
              `}
            >
              <FaGrip />
            </button>

            <button
              type="button"
              onClick={() => setViewMode("list")}
              className={`
                px-4
                py-2

                transition

                ${
                  viewMode === "list"
                    ? "bg-sky-600 text-white"
                    : "bg-white text-slate-600 hover:bg-slate-100"
                }
              `}
            >
              <FaList />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
