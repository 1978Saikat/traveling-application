/* ==========================================================
   BookingProgress.jsx

   Purpose:
   --------
   Displays the user's progress during the booking process.

   Booking Steps:
   --------------
   ✓ Booking
   ○ Guest Details
   ○ Payment
   ○ Confirmation

   Features:
   ---------
   • Responsive
   • Modern UI
   • Step Indicators
   • Connecting Progress Line

   Learning Notes:
   ---------------
   This component is currently static.

   Later we will connect it with React state so that
   the active step changes automatically while
   completing the booking process.

========================================================== */

import {
  FaCheck,
  FaHotel,
  FaUser,
  FaCreditCard,
  FaCircleCheck,
} from "react-icons/fa6";

/* ==========================================================
   Step Data

   Why?

   Instead of repeating HTML four times, we store all
   information inside an array.

   Then we simply use map().

   This keeps the code clean and scalable.

========================================================== */

const bookingSteps = [
  {
    id: 1,
    title: "Booking",
    icon: FaHotel,
    completed: true,
    active: false,
  },

  {
    id: 2,
    title: "Guest Details",
    icon: FaUser,
    completed: false,
    active: true,
  },

  {
    id: 3,
    title: "Payment",
    icon: FaCreditCard,
    completed: false,
    active: false,
  },

  {
    id: 4,
    title: "Confirmation",
    icon: FaCircleCheck,
    completed: false,
    active: false,
  },
];

export default function BookingProgress() {
  return (
    <section
      className="
        rounded-3xl
        border
        border-gray-200
        bg-white
        p-4
        md:p-6
        shadow-sm
      "
    >
      {/* ==========================================
          Heading
      ========================================== */}

      <div className="mb-8">
        <h2
          className="
            text-1xl
            md:text-2xl
            font-bold
            text-slate-900
          "
        >
          Booking Progress
        </h2>

        <p
          className="
            mt-2
            text-gray-500
          "
        >
          Complete each step to confirm your reservation.
        </p>
      </div>

      {/* ==========================================
          Steps
      ========================================== */}

      <div
        className="
          grid
          grid-cols-2
          gap-4
          md:gap-8

          md:grid-cols-4
        "
      >
        {bookingSteps.map((step) => {
          const Icon = step.icon;

          return (
            <div
              key={step.id}
              className="
                relative

                flex
                flex-col
                items-center

                text-center
              "
            >
              {/* ==================================
                  Connecting Line

                  Hide for Last Step
              =================================== */}

              {step.id !== bookingSteps.length && (
                <div
                  className="
                    absolute

                    left-1/2
                    top-6

                    hidden
                    h-1
                    w-full

                    md:block

                    bg-gray-200
                  "
                >
                  {step.completed && (
                    <div
                      className="
                        h-full
                        w-full
                        bg-sky-600
                      "
                    />
                  )}
                </div>
              )}

              {/* ==================================
                  Step Circle
              =================================== */}

              <div
                className={`
                  relative
                  z-10

                  flex
                  h-14
                  w-14
                  items-center
                  justify-center

                  rounded-full

                  border-4

                  ${
                    step.completed
                      ? "border-sky-600 bg-sky-600 text-white"
                      : step.active
                        ? "border-sky-600 bg-white text-sky-600"
                        : "border-gray-300 bg-white text-gray-400"
                  }
                `}
              >
                {step.completed ? <FaCheck /> : <Icon className="text-lg" />}
              </div>

              {/* ==================================
                  Step Title
              =================================== */}

              <h3
                className={`
                  mt-4
                  font-semibold

                  ${step.active ? "text-sky-600" : "text-slate-700"}
                `}
              >
                {step.title}
              </h3>

              {/* ==================================
                  Step Status
              =================================== */}

              <p
                className={`
                  mt-2
                  text-sm

                  ${
                    step.completed
                      ? "text-green-600"
                      : step.active
                        ? "text-sky-600"
                        : "text-gray-400"
                  }
                `}
              >
                {step.completed
                  ? "Completed"
                  : step.active
                    ? "Current Step"
                    : "Pending"}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
