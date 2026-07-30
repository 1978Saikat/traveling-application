/* ==========================================================
   SpecialRequest.jsx

   Purpose:
   --------
   Allow guests to personalize their stay by selecting
   optional services and providing additional requests.

   Features:
   ---------
   • Special Occasion
   • Early Check-in
   • Late Check-out
   • Additional Requests

   Future Enhancements:
   --------------------
   • Save preferences
   • Hotel availability check
   • Additional service pricing
   • Backend integration

   Learning Notes:
   ---------------
   This component currently provides only the UI.
   Later we will connect it with React Hook Form
   and backend APIs.

========================================================== */

import { FaRegMessage } from "react-icons/fa6";

export default function SpecialRequest() {
  return (
    <section
      className="
        rounded-3xl
        border
        border-gray-200
        bg-white
        p-4
        md:p-8
        shadow-sm
      "
    >
      {/* ==========================================
          Section Header
      ========================================== */}

      <div className="flex items-center gap-4">
        <div
          className="
            flex
            h-14
            w-14
            items-center
            justify-center

            rounded-full

            bg-purple-100

            text-purple-600
          "
        >
          <FaRegMessage className="text-xl" />
        </div>

        <div>
          <h2
            className="
              text-1xl
              md:text-2xl
              font-bold
              text-slate-900
            "
          >
            Special Requests
          </h2>

          <p
            className="
              mt-1
              text-gray-500
            "
          >
            Let us know how we can make your stay even more comfortable.
          </p>
        </div>
      </div>

      {/* ==========================================
          Form Starts Here
      ========================================== */}

      <div className="mt-10">
        {/* ======================================
            Special Occasion

            Mobile : 1

            Desktop : 2
        ======================================= */}

        <div
          className="
            grid
            gap-6

            md:grid-cols-2
          "
        >
          {/* Occasion */}

          <div>
            <label
              htmlFor="occasion"
              className="
                mb-2
                block

                font-medium

                text-slate-700
              "
            >
              Special Occasion
            </label>

            <select
              id="occasion"
              className="
                w-full

                rounded-xl

                border
                border-gray-300

                bg-white

                px-4
                py-3

                outline-none

                transition

                focus:border-purple-500
                focus:ring-4
                focus:ring-purple-100
              "
            >
              <option>No Occasion</option>

              <option>Birthday</option>

              <option>Anniversary</option>

              <option>Honeymoon</option>

              <option>Family Vacation</option>

              <option>Business Trip</option>
            </select>
          </div>

          {/* ====================================
              PART 2 STARTS HERE
              Next we'll add
              • Early Check-in
              • Late Check-out
          ===================================== */}
          {/* ======================================
              Early Check-in
          ======================================= */}

          <div>
            <label
              htmlFor="earlyCheckIn"
              className="
                mb-2
                block

                font-medium

                text-slate-700
              "
            >
              Early Check-in
            </label>

            <select
              id="earlyCheckIn"
              className="
                w-full

                rounded-xl

                border
                border-gray-300

                bg-white

                px-4
                py-3

                outline-none

                transition

                focus:border-purple-500
                focus:ring-4
                focus:ring-purple-100
              "
            >
              <option>No</option>

              <option>Yes (Subject to Availability)</option>
            </select>
          </div>
        </div>

        {/* ======================================
            Check-out Preference

            Mobile : 1 Column
            Desktop : 2 Columns
        ======================================= */}

        <div
          className="
            mt-8

            grid
            gap-6

            md:grid-cols-2
          "
        >
          {/* Late Check-out */}

          <div>
            <label
              htmlFor="lateCheckOut"
              className="
                mb-2
                block

                font-medium

                text-slate-700
              "
            >
              Late Check-out
            </label>

            <select
              id="lateCheckOut"
              className="
                w-full

                rounded-xl

                border
                border-gray-300

                bg-white

                px-4
                py-3

                outline-none

                transition

                focus:border-purple-500
                focus:ring-4
                focus:ring-purple-100
              "
            >
              <option>No</option>

              <option>Yes (Subject to Availability)</option>
            </select>
          </div>

          {/* Airport Pickup Required */}

          <div>
            <label
              htmlFor="airportPickup"
              className="
                mb-2
                block

                font-medium

                text-slate-700
              "
            >
              Airport Pickup Required
            </label>

            <select
              id="airportPickup"
              className="
                w-full

                rounded-xl

                border
                border-gray-300

                bg-white

                px-4
                py-3

                outline-none

                transition

                focus:border-purple-500
                focus:ring-4
                focus:ring-purple-100
              "
            >
              <option>No</option>

              <option>Yes</option>
            </select>
          </div>
        </div>

        {/* ======================================
    Additional Requests
====================================== */}

        <div className="mt-8">
          <label
            htmlFor="additionalRequest"
            className="
      mb-2
      block

      font-medium

      text-slate-700
    "
          >
            Additional Requests
          </label>

          <textarea
            id="additionalRequest"
            rows={5}
            placeholder="Example: Need a baby cot, high-floor room, vegetarian breakfast, etc."
            className="
      w-full

      rounded-xl

      border
      border-gray-300

      bg-white

      px-4
      py-3

      outline-none

      transition

      resize-none

      focus:border-purple-500
      focus:ring-4
      focus:ring-purple-100
    "
          />
        </div>

        {/* ======================================
    Save Request Button
====================================== */}

        <div
          className="
    mt-8

    flex

    justify-end
  "
        >
          <button
            type="button"
            className="
              rounded-xl

              bg-sky-600

              px-8
              py-3

              font-semibold
              text-white

              transition
              duration-300

              hover:bg-sky-700
              hover:shadow-lg

              active:scale-[0.98]
            "
          >
            Save Request
          </button>
        </div>
      </div>
    </section>
  );
}