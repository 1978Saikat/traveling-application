/* ==========================================================
   FoodSearch.jsx

   Purpose:
   --------
   Search form for Food Packages.

   Search criteria:
   • Destination
   • Meal Type
   • Guests
   • Cuisine

   Important:
   ----------
   Food is an add-on service in this application.

   Date, time, and food availability are intentionally
   NOT handled here.

   The parent component (FoodPackages.jsx) owns the
   search state and receives the submitted values through
   the onSearch callback.

========================================================== */

import { useState } from "react";

import {
  FaBowlFood,
  FaLocationDot,
  FaMagnifyingGlass,
  FaRotateLeft,
  FaUsers,
} from "react-icons/fa6";

/* ==========================================================
   Initial Search State
========================================================== */

const initialSearchData = {
  destination: "",
  mealType: "Any Meal",
  guests: 1,
  cuisine: "Any Cuisine",
};

/* ==========================================================
   Component
========================================================== */

export default function FoodSearch({ onSearch }) {
  const [searchData, setSearchData] = useState(initialSearchData);

  /* ========================================================
     Handle Input Changes
  ======================================================== */

  function handleChange(event) {
    const { name, value } = event.target;

    setSearchData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  /* ========================================================
     Handle Search
  ======================================================== */

  function handleSubmit(event) {
    event.preventDefault();

    /*
     * Send the search values to the parent.
     *
     * FoodPackages.jsx will be responsible for
     * applying the search criteria to the package data.
     */

    onSearch?.(searchData);
  }

  /* ========================================================
     Reset Search
  ======================================================== */

  function handleReset() {
    setSearchData(initialSearchData);

    /*
     * Tell the parent that the search has been cleared.
     */

    onSearch?.(initialSearchData);
  }

  /* ========================================================
     Render
  ======================================================== */

  return (
    <section
      id="food-search"
      className="
        bg-white

        py-16
      "
    >
      <div
        className="
          mx-auto

          max-w-7xl

          px-6
        "
      >
        {/* ==================================================
            Search Header
        ================================================== */}

        <div
          className="
            mb-8

            text-center
          "
        >
          <span
            className="
              inline-flex
              items-center
              gap-2

              rounded-full

              bg-orange-100

              px-4
              py-2

              text-sm
              font-semibold

              text-orange-700
            "
          >
            <FaBowlFood />
            Find Your Food Experience
          </span>

          <h2
            className="
              mt-4

              text-3xl
              font-bold

              text-slate-900

              md:text-4xl
            "
          >
            Search Food Packages
          </h2>

          <p
            className="
              mx-auto

              mt-3

              max-w-2xl

              text-slate-600
            "
          >
            Discover authentic local cuisines and memorable food experiences at
            your destination.
          </p>
        </div>

        {/* ==================================================
            Search Form
        ================================================== */}

        <form
          onSubmit={handleSubmit}
          className="
            rounded-3xl

            border
            border-slate-200

            bg-white

            p-5

            shadow-lg
          "
        >
          <div
            className="
              grid

              gap-4

              md:grid-cols-2

              lg:grid-cols-5
            "
          >
            {/* ==============================================
                Destination
            =============================================== */}

            <div>
              <label
                htmlFor="food-destination"
                className="
                  mb-2

                  flex
                  items-center
                  gap-2

                  text-sm
                  font-semibold

                  text-slate-700
                "
              >
                <FaLocationDot
                  className="
                    text-orange-600
                  "
                />
                Destination
              </label>

              <input
                id="food-destination"
                type="text"
                name="destination"
                value={searchData.destination}
                onChange={handleChange}
                placeholder="Where are you going?"
                autoComplete="off"
                className="
                  w-full

                  rounded-xl

                  border
                  border-slate-300

                  px-4
                  py-3

                  text-sm

                  outline-none

                  transition

                  focus:border-orange-500

                  focus:ring-2
                  focus:ring-orange-100
                "
              />
            </div>

            {/* ==============================================
                Meal Type
            =============================================== */}

            <div>
              <label
                htmlFor="food-meal-type"
                className="
                  mb-2

                  flex
                  items-center
                  gap-2

                  text-sm
                  font-semibold

                  text-slate-700
                "
              >
                <FaBowlFood
                  className="
                    text-orange-600
                  "
                />
                Meal Type
              </label>

              <select
                id="food-meal-type"
                name="mealType"
                value={searchData.mealType}
                onChange={handleChange}
                className="
                  w-full

                  rounded-xl

                  border
                  border-slate-300

                  bg-white

                  px-4
                  py-3

                  text-sm

                  outline-none

                  transition

                  focus:border-orange-500

                  focus:ring-2
                  focus:ring-orange-100
                "
              >
                <option value="Any Meal">Any Meal</option>

                <option value="Breakfast">Breakfast</option>

                <option value="Lunch">Lunch</option>

                <option value="Dinner">Dinner</option>

                <option value="Snacks">Snacks</option>
              </select>
            </div>

            {/* ==============================================
                Guests
            =============================================== */}

            <div>
              <label
                htmlFor="food-guests"
                className="
                  mb-2

                  flex
                  items-center
                  gap-2

                  text-sm
                  font-semibold

                  text-slate-700
                "
              >
                <FaUsers
                  className="
                    text-orange-600
                  "
                />
                Guests
              </label>

              <input
                id="food-guests"
                type="number"
                name="guests"
                min="1"
                max="50"
                value={searchData.guests}
                onChange={handleChange}
                className="
                  w-full

                  rounded-xl

                  border
                  border-slate-300

                  px-4
                  py-3

                  text-sm

                  outline-none

                  transition

                  focus:border-orange-500

                  focus:ring-2
                  focus:ring-orange-100
                "
              />
            </div>

            {/* ==============================================
                Cuisine
            =============================================== */}

            <div>
              <label
                htmlFor="food-cuisine"
                className="
                  mb-2

                  flex
                  items-center
                  gap-2

                  text-sm
                  font-semibold

                  text-slate-700
                "
              >
                <FaBowlFood
                  className="
                    text-orange-600
                  "
                />
                Cuisine
              </label>

              <select
                id="food-cuisine"
                name="cuisine"
                value={searchData.cuisine}
                onChange={handleChange}
                className="
                  w-full

                  rounded-xl

                  border
                  border-slate-300

                  bg-white

                  px-4
                  py-3

                  text-sm

                  outline-none

                  transition

                  focus:border-orange-500

                  focus:ring-2
                  focus:ring-orange-100
                "
              >
                <option value="Any Cuisine">Any Cuisine</option>

                <option value="Bengali">Bengali</option>

                <option value="North Indian">North Indian</option>

                <option value="Rajasthani">Rajasthani</option>

                <option value="South Indian">South Indian</option>

                <option value="Goan">Goan</option>

                <option value="Mughlai">Mughlai</option>

                <option value="Sikkimese">Sikkimese</option>

                <option value="Kerala">Kerala</option>
              </select>
            </div>

            {/* ==============================================
                Actions
            =============================================== */}

            <div
              className="
                flex

                items-end

                gap-2

                md:col-span-2

                lg:col-span-1
              "
            >
              {/* Search */}

              <button
                type="submit"
                className="
                  flex
                  min-h-12

                  flex-1

                  items-center
                  justify-center
                  gap-2

                  rounded-xl

                  bg-orange-600

                  px-5
                  py-3

                  text-sm
                  font-bold

                  text-white

                  transition

                  hover:bg-orange-700

                  focus:outline-none

                  focus:ring-4
                  focus:ring-orange-100
                "
              >
                <FaMagnifyingGlass />
                Search
              </button>

              {/* Reset */}

              <button
                type="button"
                onClick={handleReset}
                className="
                  flex
                  min-h-12

                  items-center
                  justify-center

                  rounded-xl

                  border
                  border-slate-300

                  px-4
                  py-3

                  text-sm
                  font-semibold

                  text-slate-600

                  transition

                  hover:border-orange-300

                  hover:text-orange-600

                  focus:outline-none

                  focus:ring-4
                  focus:ring-orange-100
                "
                aria-label="Reset food search"
                title="Reset search"
              >
                <FaRotateLeft />
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
