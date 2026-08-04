/* ==========================================================
   HotelSearch.jsx

   Purpose:
   --------
   Hotel search section.

   Displays:
   • Destination
   • Check-in
   • Check-out
   • Guests
   • Search Button

   Future Backend:
   ---------------
   Search parameters will be sent directly
   to the backend API.

========================================================== */

import { useState } from "react";

import {
  FaLocationDot,
  FaCalendarDays,
  FaUserGroup,
  FaMagnifyingGlass,
} from "react-icons/fa6";

export default function HotelSearch() {
  const [searchData, setSearchData] = useState({
    destination: "",
    checkIn: "",
    checkOut: "",
    guests: 2,
  });

  /* ======================================
      Input Change
  ======================================= */

  function handleChange(event) {
    const { name, value } = event.target;

    setSearchData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  /* ======================================
      Search
  ======================================= */

  function handleSearch(event) {
    event.preventDefault();

    console.log("Hotel Search");

    console.log(searchData);

    /*
      Future Backend

      axios.get("/api/hotels", {
        params: searchData,
      })

    */
  }

  return (
    <section
      className="
        relative
        -mt-16
        z-20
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
          onSubmit={handleSearch}
          className="
            rounded-3xl

            bg-white

            p-6

            shadow-2xl
          "
        >
          <div
            className="
              grid
              gap-6

              lg:grid-cols-5
            "
          >
            {/* ======================================
                Destination
            ======================================= */}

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
                <FaLocationDot />
                Destination
              </label>

              <input
                type="text"
                name="destination"
                placeholder="Where are you going?"
                value={searchData.destination}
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

                  focus:border-sky-500
                "
              />
            </div>

            {/* ======================================
                Check In
            ======================================= */}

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
                <FaCalendarDays />
                Check-in
              </label>

              <input
                type="date"
                name="checkIn"
                value={searchData.checkIn}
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

                  focus:border-sky-500
                "
              />
            </div>

            {/* ======================================
                Check Out
            ======================================= */}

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
                <FaCalendarDays />
                Check-out
              </label>

              <input
                type="date"
                name="checkOut"
                value={searchData.checkOut}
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

                  focus:border-sky-500
                "
              />
            </div>

            {/* ======================================
                Guests
            ======================================= */}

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
                <FaUserGroup />
                Guests
              </label>

              <select
                name="guests"
                value={searchData.guests}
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

                  focus:border-sky-500
                "
              >
                <option value={1}>1 Guest</option>
                <option value={2}>2 Guests</option>
                <option value={3}>3 Guests</option>
                <option value={4}>4 Guests</option>
                <option value={5}>5 Guests</option>
                <option value={6}>6+ Guests</option>
              </select>
            </div>

            {/* ======================================
                Button
            ======================================= */}

            <div
              className="
                flex
                items-end
              "
            >
              <button
                type="submit"
                className="
                  flex
                  w-full
                  items-center
                  justify-center
                  gap-3

                  rounded-xl

                  bg-sky-600

                  px-6
                  py-3

                  font-semibold

                  text-white

                  transition
                  duration-300

                  hover:bg-sky-700
                "
              >
                <FaMagnifyingGlass />
                Search Hotels
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
