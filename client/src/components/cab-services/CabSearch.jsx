/* ==========================================================
   CabSearch.jsx

   Purpose:
   --------
   Search form for Cab Services.

   Displays:
   • Pickup Location
   • Drop Location
   • Pickup Date
   • Pickup Time
   • Trip Type
   • Passengers
   • Search Button

   Future Backend:
   ---------------
   • Google Maps API
   • Search API
   • Dynamic Suggestions

========================================================== */

import { useState } from "react";

import {
  FaLocationDot,
  FaCalendarDays,
  FaClock,
  FaUsers,
  FaTaxi,
  FaMagnifyingGlass,
  FaRotateLeft,
} from "react-icons/fa6";

export default function CabSearch() {
  const [searchData, setSearchData] = useState({
    pickup: "",
    drop: "",
    date: "",
    time: "",
    tripType: "One Way",
    passengers: 1,
  });

  function handleChange(event) {
    const { name, value } = event.target;

    setSearchData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    console.log(searchData);

    // Future:
    // Search API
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

  return (
    <section
      id="cab-search"
      className="
        bg-white

        py-10
      "
    >
      <div
        className="
          mx-auto

          max-w-7xl

          px-6
        "
      >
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

              lg:grid-cols-4
            "
          >
            {/* Pickup */}

            <div>
              <label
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
                <FaLocationDot className="text-sky-600" />
                Pickup
              </label>

              <input
                type="text"
                name="pickup"
                value={searchData.pickup}
                onChange={handleChange}
                placeholder="Pickup Location"
                className="
                  w-full

                  rounded-xl

                  border
                  border-slate-300

                  px-4
                  py-3

                  outline-none

                  focus:border-sky-600
                "
              />
            </div>

            {/* Drop */}

            <div>
              <label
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
                <FaLocationDot className="text-sky-600" />
                Drop
              </label>

              <input
                type="text"
                name="drop"
                value={searchData.drop}
                onChange={handleChange}
                placeholder="Drop Location"
                className="
                  w-full

                  rounded-xl

                  border
                  border-slate-300

                  px-4
                  py-3

                  outline-none

                  focus:border-sky-600
                "
              />
            </div>

            {/* Date */}

            <div>
              <label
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
                <FaCalendarDays className="text-sky-600" />
                Date
              </label>

              <input
                type="date"
                name="date"
                value={searchData.date}
                onChange={handleChange}
                className="
                  w-full

                  rounded-xl

                  border
                  border-slate-300

                  px-4
                  py-3

                  outline-none

                  focus:border-sky-600
                "
              />
            </div>

            {/* Time */}

            <div>
              <label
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
                <FaClock className="text-sky-600" />
                Time
              </label>

              <input
                type="time"
                name="time"
                value={searchData.time}
                onChange={handleChange}
                className="
                  w-full

                  rounded-xl

                  border
                  border-slate-300

                  px-4
                  py-3

                  outline-none

                  focus:border-sky-600
                "
              />
            </div>

            {/* Trip Type */}

            <div>
              <label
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
                <FaTaxi className="text-sky-600" />
                Trip
              </label>

              <select
                name="tripType"
                value={searchData.tripType}
                onChange={handleChange}
                className="
                  w-full

                  rounded-xl

                  border
                  border-slate-300

                  px-4
                  py-3

                  outline-none

                  focus:border-sky-600
                "
              >
                <option>One Way</option>
                <option>Round Trip</option>
                <option>Airport Transfer</option>
                <option>Local Rental</option>
              </select>
            </div>

            {/* Passengers */}

            <div>
              <label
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
                <FaUsers className="text-sky-600" />
                Passengers
              </label>

              <select
                name="passengers"
                value={searchData.passengers}
                onChange={handleChange}
                className="
                  w-full

                  rounded-xl

                  border
                  border-slate-300

                  px-4
                  py-3

                  outline-none

                  focus:border-sky-600
                "
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map((number) => (
                  <option key={number} value={number}>
                    {number}
                  </option>
                ))}
              </select>
            </div>

            {/* Search Button */}
            <div
              className="flex

                items-end

                gap-2

                md:col-span-2

                lg:col-span-1"
            >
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

                bg-sky-600

                px-5
                py-3

                text-sm
                font-bold

                text-white

                transition

                hover:bg-sky-700

                focus:outline-none

                focus:ring-4
                focus:ring-sky-600
              "
              >
                <FaMagnifyingGlass />
                Search Cabs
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
  
                    hover:border-sky-700
  
                    hover:text-sky-700
  
                    focus:outline-none
  
                    focus:ring-4
                    focus:ring-sky-700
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
