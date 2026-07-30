/* ==========================================================
   CabSelection.jsx

   Purpose:
   --------
   Display optional cab services that users can
   add to their booking.

   Features:
   ---------
   • Airport Pickup
   • Railway Station Pickup
   • Local Sightseeing
   • Multiple Vehicle Types

   Future Enhancements:
   --------------------
   • Live Fare Calculation
   • Distance API
   • Google Maps Integration
   • Driver Assignment
   • Vehicle Availability

   Learning Notes:
   ---------------
   This component currently builds only the UI.

   Later we'll connect it with React State so that
   users can select a cab and the booking summary
   updates automatically.

========================================================== */

import {
  FaCarSide,
  FaUserGroup,
  FaSuitcaseRolling,
  FaStar,
  FaCircleCheck,
} from "react-icons/fa6";

/* ==========================================================
   Cab Data

   Why store data in an array?

   Because React can generate multiple cab cards
   automatically using map().

========================================================== */

const cabOptions = [
  {
    id: 1,

    name: "Go Cab",

    image:
      "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=1200&auto=format&fit=crop&q=80",

    description: "Luxury ride for a premium travel experience.",

    passengers: 4,

    luggage: 3,

    price: 999,

    features: [
      "Luxury Interior",
      "Premium Driver",
      "Complimentary Water",
      "Airport Pickup",
    ],
  },

  {
    id: 2,

    name: "Sedan",

    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&auto=format&fit=crop&q=80",

    description: "Comfortable sedan suitable for couples and small families.",

    passengers: 4,

    luggage: 2,

    price: 1499,

    features: [
      "Airport Pickup",
      "AC Vehicle",
      "Professional Driver",
      "24x7 Service",
    ],
  },

  {
    id: 3,

    name: "SUV",

    image:
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=1200&auto=format&fit=crop&q=80",

    description: "Perfect choice for families and group travel.",

    passengers: 6,

    luggage: 4,

    price: 2499,

    features: [
      "Extra Space",
      "Airport Pickup",
      "Professional Driver",
      "AC Vehicle",
    ],
  },

  {
    id: 4,

    name: "Luxury Premium",

    image:
      "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=1200&auto=format&fit=crop&q=80",

    description: "Luxury ride for a premium travel experience.",

    passengers: 4,

    luggage: 3,

    price: 3999,

    features: [
      "Luxury Interior",
      "Premium Driver",
      "Complimentary Water",
      "Airport Pickup",
    ],
  },
];

export default function CabSelection() {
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

            bg-indigo-100

            text-indigo-600
          "
        >
          <FaCarSide className="text-xl" />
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
            Airport & Local Cab Service
          </h2>

          <p
            className="
              mt-1
              text-gray-500
            "
          >
            Book your transportation in advance for a smooth and comfortable
            journey.
          </p>
        </div>
      </div>

      {/* ==========================================
          Cab Cards

          Mobile : 1

          Tablet : 2

          Desktop : 3
      ========================================== */}

      <div
        className="
          mt-10

          grid
          gap-6

          md:grid-cols-1
          xl:grid-cols-2
        "
      >
        {cabOptions.map((cab) => (
          <CabCard key={cab.id} cab={cab} />
        ))}
      </div>
    </section>
  );
}

/* ==========================================================
   CabCard Component

   This reusable component displays
   a single cab option.

========================================================== */

function CabCard({ cab }) {
  return (
    <article
      className="
        flex
        h-auto
        lg:h-full
        xl:h-full
        flex-col

        overflow-hidden

        rounded-3xl

        border
        border-gray-200

        bg-white

        shadow-sm

        transition
        duration-300

        hover:shadow-lg
      "
    >
      {/* ==========================================
          Vehicle Image
      ========================================== */}

      <div className="overflow-hidden">
        <img
          src={cab.image}
          alt={cab.name}
          loading="lazy"
          className="
            h-52
            w-full
            object-cover

            transition
            duration-500

            hover:scale-105
          "
        />
      </div>

      {/* ==========================================
          Card Content
      ========================================== */}

      <div className="p-6 flex flex-col h-auto md:h-full">
        {/* Vehicle Name */}

        <h3
          className="
            text-1xl
            md:text-2xl
            font-bold
            text-slate-900
          "
        >
          {cab.name}
        </h3>

        {/* Description */}

        <p
          className="
            mt-3

            text-sm
            leading-6

            text-gray-600
          "
        >
          {cab.description}
        </p>

        {/* ======================================
            Vehicle Capacity
        ======================================= */}

        <div
          className="
            mt-2
            md:mt-6

            flex
            flex-wrap
            gap-6
          "
        >
          {/* Passengers */}

          <div className="flex items-center gap-2">
            <FaUserGroup className="text-indigo-600" />

            <span
              className="
                text-sm
                text-slate-700
              "
            >
              {cab.passengers} Passengers
            </span>
          </div>

          {/* Luggage */}

          <div className="flex items-center gap-2">
            <FaSuitcaseRolling className="text-indigo-600" />

            <span
              className="
                text-sm
                text-slate-700
              "
            >
              {cab.luggage} Bags
            </span>
          </div>
        </div>

        {/* ======================================
            Included Features
        ======================================= */}

        <div className="mt-6">
          <h4
            className="
              text-sm
              font-semibold
              uppercase
              tracking-wide

              text-slate-700
            "
          >
            Included
          </h4>

          <div
            className="
              mt-3

              grid
              grid-cols-1
              md:grid-cols-2

              gap-3
            "
          >
            {cab.features.map((feature) => (
              <div
                key={feature}
                className="
                  flex
                  items-center
                  gap-2
                "
              >
                <FaCircleCheck
                  className="
                    text-green-600
                    shrink-0
                  "
                />

                <span
                  className="
                    text-sm
                    text-slate-700
                  "
                >
                  {feature}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ======================================
            Price & Button
        ======================================= */}

        <div
          className="
            flex
            mt-auto
            items-center
            justify-between

            border-t
            border-gray-200

            pt-6
          "
        >
          {/* Price */}

          <div>
            <p
              className="
                text-sm
                text-gray-500
              "
            >
              Starting From
            </p>

            <h4
              className="
                mt-1

                text-3xl
                font-bold

                text-slate-900
              "
            >
              ₹{cab.price.toLocaleString("en-IN")}
            </h4>
          </div>

          {/* Add Button */}

          <button
            type="button"
            className="
              rounded-xl

              bg-sky-600

              px-6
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
            Add
          </button>
        </div>
      </div>
    </article>
  );
}