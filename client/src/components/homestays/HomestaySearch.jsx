/* ==========================================================
   HomestaySearch.jsx

   Purpose:
   --------
   Search section for the Homestays page.

   Displays:
   • Destination
   • Check-in
   • Check-out
   • Guests
   • Search Button

   Future Backend:
   ---------------
   Search will connect to MongoDB/API.

========================================================== */

import { useState } from "react";

import {
  FaLocationDot,
  FaCalendarDays,
  FaUsers,
  FaMagnifyingGlass,
} from "react-icons/fa6";

export default function HomestaySearch() {
  const [search, setSearch] = useState({
    destination: "",
    checkIn: "",
    checkOut: "",
    guests: 2,
  });

  function handleChange(event) {
    const { name, value } = event.target;

    setSearch((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    console.log(search);

    /*
      Future Backend

      GET /api/homestays

      {
        destination,
        checkIn,
        checkOut,
        guests
      }
    */
  }

  return (
    <section className="relative -mt-16 z-20">
      <div className="mx-auto max-w-7xl px-6">
        <form
          onSubmit={handleSubmit}
          className="
            rounded-3xl

            bg-white

            p-6

            shadow-2xl

            lg:p-8
          "
        >
          <div className="grid gap-6 lg:grid-cols-5">
            {/* Destination */}

            <div>
              <label className="mb-2 flex items-center gap-2 font-semibold text-slate-700">
                <FaLocationDot className="text-emerald-600" />
                Destination
              </label>

              <input
                type="text"
                name="destination"
                value={search.destination}
                onChange={handleChange}
                placeholder="Where would you like to stay?"
                className="
                  w-full

                  rounded-xl

                  border
                  border-slate-300

                  px-4
                  py-3

                  outline-none

                  transition

                  focus:border-emerald-600
                "
              />
            </div>

            {/* Check In */}

            <div>
              <label className="mb-2 flex items-center gap-2 font-semibold text-slate-700">
                <FaCalendarDays className="text-emerald-600" />
                Check In
              </label>

              <input
                type="date"
                name="checkIn"
                value={search.checkIn}
                onChange={handleChange}
                className="
                  w-full

                  rounded-xl

                  border
                  border-slate-300

                  px-4
                  py-3

                  outline-none

                  transition

                  focus:border-emerald-600
                "
              />
            </div>

            {/* Check Out */}

            <div>
              <label className="mb-2 flex items-center gap-2 font-semibold text-slate-700">
                <FaCalendarDays className="text-emerald-600" />
                Check Out
              </label>

              <input
                type="date"
                name="checkOut"
                value={search.checkOut}
                onChange={handleChange}
                className="
                  w-full

                  rounded-xl

                  border
                  border-slate-300

                  px-4
                  py-3

                  outline-none

                  transition

                  focus:border-emerald-600
                "
              />
            </div>

            {/* Guests */}

            <div>
              <label className="mb-2 flex items-center gap-2 font-semibold text-slate-700">
                <FaUsers className="text-emerald-600" />
                Guests
              </label>

              <select
                name="guests"
                value={search.guests}
                onChange={handleChange}
                className="
                  w-full

                  rounded-xl

                  border
                  border-slate-300

                  px-4
                  py-3

                  outline-none

                  transition

                  focus:border-emerald-600
                "
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map((guest) => (
                  <option key={guest} value={guest}>
                    {guest} Guest{guest > 1 && "s"}
                  </option>
                ))}
              </select>
            </div>

            {/* Search Button */}

            <div className="flex items-end">
              <button
                type="submit"
                className="
                  flex
                  w-full
                  items-center
                  justify-center
                  gap-3

                  rounded-xl

                  bg-emerald-600

                  px-6
                  py-3

                  font-semibold

                  text-white

                  transition
                  duration-300

                  hover:bg-emerald-700
                "
              >
                <FaMagnifyingGlass />
                Search
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
