/* ==========================================================
   GuestDetailsForm.jsx

   Purpose:
   --------
   Collect guest information required for booking.

   Information Collected:
   ----------------------
   • First Name
   • Last Name
   • Email Address
   • Mobile Number
   • Country
   • City

   Future Enhancements:
   --------------------
   • React Hook Form
   • Form Validation
   • API Integration
   • Auto-fill Logged-in User

   Learning Notes:
   ---------------
   In this version we are only creating the UI.

   Form validation and state management will be
   added later after completing the Booking UI.

========================================================== */

import { FaUser } from "react-icons/fa6";

export default function GuestDetailsForm() {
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
      {/* ==================================================
          Section Header
      =================================================== */}

      <div className="flex items-center gap-4">
        {/* Icon */}

        <div
          className="
            flex
            h-14
            w-14
            items-center
            justify-center

            rounded-full

            bg-sky-100

            text-sky-600
          "
        >
          <FaUser className="text-xl" />
        </div>

        {/* Heading */}

        <div>
          <h2
            className="
              text-1xl
              md:text-2xl
              font-bold
              text-slate-900
            "
          >
            Guest Details
          </h2>

          <p
            className="
              mt-1
              text-gray-500
            "
          >
            Please provide the primary guest information.
          </p>
        </div>
      </div>

      {/* ==================================================
          Form Starts Here
      =================================================== */}

      <form className="mt-10">
        {/* ==============================================
            Name Section

            Desktop : 2 Columns
            Mobile  : 1 Column
        =============================================== */}

        <div
          className="
            grid
            gap-6

            md:grid-cols-2
          "
        >
          {/* First Name */}

          <div>
            <label
              htmlFor="firstName"
              className="
                mb-2
                block
                font-medium
                text-slate-700
              "
            >
              First Name
            </label>

            <input
              id="firstName"
              type="text"
              placeholder="Enter first name"
              className="
                w-full

                rounded-xl

                border
                border-gray-300

                px-4
                py-3

                outline-none

                transition

                focus:border-sky-500
                focus:ring-4
                focus:ring-sky-100
              "
            />
          </div>

          {/* Last Name */}

          <div>
            <label
              htmlFor="lastName"
              className="
                mb-2
                block
                font-medium
                text-slate-700
              "
            >
              Last Name
            </label>

            <input
              id="lastName"
              type="text"
              placeholder="Enter last name"
              className="
                w-full

                rounded-xl

                border
                border-gray-300

                px-4
                py-3

                outline-none

                transition

                focus:border-sky-500
                focus:ring-4
                focus:ring-sky-100
              "
            />
          </div>
        </div>

        {/* =================================================
            PART 2 STARTS FROM HERE

            Next we will add:

            • Email
            • Phone Number
            • Country
            • City
        ================================================= */}
      </form>
    </section>
  );
}

        {
          /* ==============================================
            Contact Information

            Desktop : 2 Columns
            Mobile  : 1 Column
        =============================================== */
        }

        <div
          className="
            mt-8

            grid
            gap-6

            md:grid-cols-2
          "
        >
          {/* Email Address */}

          <div>
            <label
              htmlFor="email"
              className="
                mb-2
                block
                font-medium
                text-slate-700
              "
            >
              Email Address
            </label>

            <input
              id="email"
              type="email"
              placeholder="example@email.com"
              className="
                w-full

                rounded-xl

                border
                border-gray-300

                px-4
                py-3

                outline-none

                transition

                focus:border-sky-500
                focus:ring-4
                focus:ring-sky-100
              "
            />
          </div>

          {/* Mobile Number */}

          <div>
            <label
              htmlFor="phone"
              className="
                mb-2
                block
                font-medium
                text-slate-700
              "
            >
              Mobile Number
            </label>

            <input
              id="phone"
              type="tel"
              placeholder="+91 9876543210"
              className="
                w-full

                rounded-xl

                border
                border-gray-300

                px-4
                py-3

                outline-none

                transition

                focus:border-sky-500
                focus:ring-4
                focus:ring-sky-100
              "
            />
          </div>
        </div>;

        {
          /* ==============================================
            Address Information

            Desktop : 2 Columns
            Mobile  : 1 Column
        =============================================== */
        }

        <div
          className="
            mt-8

            grid
            gap-6

            md:grid-cols-2
          "
        >
          {/* Country */}

          <div>
            <label
              htmlFor="country"
              className="
                mb-2
                block
                font-medium
                text-slate-700
              "
            >
              Country
            </label>

            <select
              id="country"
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

                focus:border-sky-500
                focus:ring-4
                focus:ring-sky-100
              "
            >
              <option>Select Country</option>

              <option>India</option>

              <option>United States</option>

              <option>United Kingdom</option>

              <option>Australia</option>

              <option>Canada</option>
            </select>
          </div>

          {/* City */}

          <div>
            <label
              htmlFor="city"
              className="
                mb-2
                block
                font-medium
                text-slate-700
              "
            >
              City
            </label>

            <input
              id="city"
              type="text"
              placeholder="Enter your city"
              className="
                w-full

                rounded-xl

                border
                border-gray-300

                px-4
                py-3

                outline-none

                transition

                focus:border-sky-500
                focus:ring-4
                focus:ring-sky-100
              "
            />
          </div>
        </div>;

        {
          /* =================================================
            PART 3 STARTS FROM HERE

            Next we will add

            • Arrival Time

            • Special Assistance

            • Important Booking Notes

            • Continue Button
        ================================================= */
        }
                {
                  /* ==============================================
            Arrival Information

            Desktop : 2 Columns
            Mobile  : 1 Column
        =============================================== */
                }

                <div
                  className="
            mt-8

            grid
            gap-6

            md:grid-cols-2
          "
                >
                  {/* Expected Arrival Time */}

                  <div>
                    <label
                      htmlFor="arrivalTime"
                      className="
                mb-2
                block
                font-medium
                text-slate-700
              "
                    >
                      Expected Arrival Time
                    </label>

                    <select
                      id="arrivalTime"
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

                focus:border-sky-500
                focus:ring-4
                focus:ring-sky-100
              "
                    >
                      <option>Select Arrival Time</option>
                      <option>08:00 AM - 10:00 AM</option>
                      <option>10:00 AM - 12:00 PM</option>
                      <option>12:00 PM - 02:00 PM</option>
                      <option>02:00 PM - 04:00 PM</option>
                      <option>04:00 PM - 06:00 PM</option>
                      <option>After 06:00 PM</option>
                    </select>
                  </div>

                  {/* Special Assistance */}

                  <div>
                    <label
                      htmlFor="assistance"
                      className="
                mb-2
                block
                font-medium
                text-slate-700
              "
                    >
                      Special Assistance
                    </label>

                    <select
                      id="assistance"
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

                focus:border-sky-500
                focus:ring-4
                focus:ring-sky-100
              "
                    >
                      <option>No Special Assistance</option>
                      <option>Wheelchair Assistance</option>
                      <option>Senior Citizen Support</option>
                      <option>Medical Assistance</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>;

                {
                  /* ==============================================
            Special Requests
        =============================================== */
                }

                <div className="mt-8">
                  <label
                    htmlFor="specialRequest"
                    className="
              mb-2
              block
              font-medium
              text-slate-700
            "
                  >
                    Special Requests (Optional)
                  </label>

                  <textarea
                    id="specialRequest"
                    rows={5}
                    placeholder="Example: High floor room, early check-in, anniversary decoration, etc."
                    className="
              w-full

              rounded-xl

              border
              border-gray-300

              px-4
              py-3

              outline-none

              transition

              resize-none

              focus:border-sky-500
              focus:ring-4
              focus:ring-sky-100
            "
                  />
                </div>;

                {
                  /* ==============================================
            Booking Information Notice
        =============================================== */
                }

                <div
                  className="
            mt-8

            rounded-2xl

            border
            border-sky-200

            bg-sky-50

            p-5
          "
                >
                  <h3
                    className="
              text-lg
              font-semibold
              text-slate-900
            "
                  >
                    Booking Information
                  </h3>

                  <ul
                    className="
              mt-4

              list-disc

              space-y-2

              pl-5

              text-sm
              leading-6
              text-slate-600
            "
                  >
                    <li>Please ensure all guest details are correct.</li>

                    <li>
                      A valid government-issued photo ID is required during
                      check-in.
                    </li>

                    <li>
                      Early check-in and late check-out are subject to
                      availability.
                    </li>

                    <li>
                      The hotel may contact you if additional information is
                      required.
                    </li>
                  </ul>
                </div>;

                {
                  /* ==============================================
            Continue Button

            Note:
            Currently this button does not submit the form.

            After integrating React Hook Form,
            this will become the form submit button.
        =============================================== */
                }

                <div
                  className="
            mt-10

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
              py-4

              font-semibold
              text-white

              transition
              duration-300

              hover:bg-sky-700
              hover:shadow-lg
            "
                  >
                    Continue
                  </button>
                </div>;
