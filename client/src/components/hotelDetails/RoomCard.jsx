/* ============================================================
   COMPONENT : RoomCard.jsx

   PURPOSE
   ------------------------------------------------------------
   Displays a single room card inside the Hotel Details page.

   This component is responsible for showing:

   • Room Image
   • Room Name
   • Basic Information
   • Dynamic Room Features
   • Price & Booking Section (Part 2)

   PROPS
   ------------------------------------------------------------
   room

   Expected Data Structure:

   {
      id,
      name,
      image,
      bed,
      guests,
      size,
      price,
      originalPrice,
      discount,
      roomsLeft,
      popular,
      features:[]
   }

   USED IN
   ------------------------------------------------------------
   RoomList.jsx

============================================================ */

import { Link } from "react-router-dom";

import {
  FaBed,
  FaUsers,
  FaRulerCombined,
  FaCircleCheck,
} from "react-icons/fa6";

/* ============================================================
   ROOM CARD COMPONENT
============================================================ */

export default function RoomCard({ room }) {
  return (
    <article
      className="
        overflow-hidden

        rounded-3xl
        border
        border-gray-200

        bg-white

        shadow-sm
        hover:shadow-xl

        transition-all
        duration-300
      "
    >
      {/* ======================================================
          SECTION 1
          ROOM IMAGE
      ======================================================= */}

      <div className="relative overflow-hidden">
        <img
          src={room.image}
          alt={room.name}
          className="
            h-56
            w-full

            object-cover

            transition-transform
            duration-500

            hover:scale-105

            md:h-64
            lg:h-72
          "
        />

        {/* Popular Badge */}

        {room.popular && (
          <div
            className="
              absolute
              left-5
              top-5

              rounded-full

              bg-sky-600

              px-5
              py-2

              text-sm
              font-semibold
              text-white
            "
          >
            ⭐ Most Popular
          </div>
        )}

        {/* Discount Badge */}

        <div
          className="
            absolute
            right-5
            top-5

            rounded-full

            bg-red-500

            px-4
            py-2

            text-sm
            font-semibold
            text-white
          "
        >
          {room.discount}% OFF
        </div>
      </div>

      {/* ======================================================
          SECTION 2
          ROOM CONTENT
      ======================================================= */}

      <div className="p-6">
        {/* ----------------------------------------------------
            Room Name
        ----------------------------------------------------- */}
        <h2
          className="
            text-2xl
            font-bold
            text-slate-900

            lg:text-3xl
          "
        >
          {room.name}
        </h2>
        {/* ----------------------------------------------------
            Basic Room Information

            Desktop :
            Bed • Guests • Size

            Mobile :
            Automatically wraps into multiple lines.
        ----------------------------------------------------- */}
        <div
          className="
            mt-5

            flex
            flex-wrap

            gap-x-8
            gap-y-3

            text-gray-700
          "
        >
          <InfoItem icon={<FaBed />} text={room.bed} />

          <InfoItem icon={<FaUsers />} text={room.guests} />

          <InfoItem icon={<FaRulerCombined />} text={room.size} />
        </div>
        {/* =====================================================
            SECTION 3
            ROOM FEATURES

            WHY map() ?

            Instead of writing

            Free WiFi
            Breakfast
            Mini Bar

            manually,

            React loops through the room.features array
            and creates one Feature Item automatically.

            This makes the UI completely dynamic.
        ====================================================== */}
        <div
          className="
            mt-7

            grid

            grid-cols-1

            gap-3

            xl:grid-cols-3
            lg:grid-cols-2
            sm:grid-cols-3
          "
        >
          {room.features.map((feature, index) => (
            <FeatureItem key={index} title={feature} />
          ))}
        </div>
        {/* ============================================================ SECTION
        4 PRICE & BOOKING SECTION PURPOSE
        ------------------------------------------------------------ This
        section displays: • Original Price • Discounted Price • Taxes
        Information • Room Availability • Booking Button RESPONSIVE BEHAVIOUR
        Desktop (1280px+)
        ------------------------------------------------------------ Price |
        Availability | Button Laptop / Tablet
        ------------------------------------------------------------ Price
        Availability Button Mobile
        ------------------------------------------------------------ Everything
        stacks vertically. This completely removes the large blank white spaces
        that were visible in the previous UI.
        ============================================================ */}
        <div
          className="
            mt-8

            border-t
            border-gray-200

            pt-6
          "
        >
          <div
            className="
              grid

              gap-6

              xl:grid-cols-[1fr_auto_auto]
              sm:grid-cols-[1fr_auto_auto]

              lg:grid-cols-2
              sm:grid-cols-2

              grid-cols-1

              items-center
            "
          >
            {/* =================================================
                PRICE INFORMATION
            ================================================== */}

            <div>
              {/* Original Price */}

              <p
                className="
                  text-gray-400
                  line-through
                  text-lg
                "
              >
                ₹{room.originalPrice.toLocaleString("en-IN")}
              </p>

              {/* Current Price */}

              <div
                className="
                  mt-1

                  flex
                  items-end
                  gap-3
                "
              >
                <h3
                  className="
                    text-4xl
                    font-bold
                    text-slate-900
                  "
                >
                  ₹{room.price.toLocaleString("en-IN")}
                </h3>

                <span
                  className="
                    pb-1

                    text-gray-500
                  "
                >
                  / night
                </span>
              </div>

              {/* Taxes */}

              <p
                className="
                  mt-2

                  text-sm
                  text-gray-500
                "
              >
                Includes all taxes & fees
              </p>
            </div>

            {/* =================================================
                ROOM AVAILABILITY
            ================================================== */}

            <div
              className="
                flex
                flex-col

                gap-3

                lg:items-center
                items-start
              "
            >
              <div
                className="
                  rounded-full

                  bg-red-100

                  px-4
                  py-2

                  text-sm
                  font-semibold
                  text-red-600
                "
              >
                Only {room.roomsLeft} room
                {room.roomsLeft > 1 ? "s" : ""} left
              </div>

              <div
                className="
                  rounded-full

                  bg-green-100

                  px-4
                  py-2

                  text-sm
                  font-medium
                  text-green-700
                "
              >
                Free Cancellation
              </div>
            </div>

            {/* =================================================
                BOOK NOW BUTTON
            ================================================== */}

            <div
              className="
                flex

                xl:justify-end

                justify-start
              "
            >
              <Link
                to={`/booking/${room.id}`}
                className="
                  inline-flex

                  items-center
                  justify-center

                  rounded-2xl

                  bg-sky-600

                  px-8
                  py-4

                  text-base
                  font-semibold
                  text-white

                  transition-all
                  duration-300

                  hover:bg-sky-700
                  hover:shadow-xl

                  w-full
                  sm:w-auto
                "
              >
                Select Room
              </Link>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

/* ============================================================
   REUSABLE COMPONENT
   ============================================================

   COMPONENT : InfoItem

   PURPOSE
   ------------------------------------------------------------
   Displays a single room information item.

   Example:

   🛏️ 1 King Bed

   👥 2 Guests

   📐 320 sq.ft

   WHY CREATE A SEPARATE COMPONENT?

   Instead of writing the same JSX three times,
   we write it once and reuse it.

   This follows the React principle:

   "Write Once, Reuse Everywhere"

============================================================ */

function InfoItem({ icon, text }) {
  return (
    <div
      className="
        flex
        items-center
        gap-2
      "
    >
      <span
        className="
          flex
          h-9
          w-9

          items-center
          justify-center

          rounded-full

          bg-sky-100

          text-sky-600

          shrink-0
        "
      >
        {icon}
      </span>

      <span
        className="
          text-sm
          font-medium
          text-slate-700
        "
      >
        {text}
      </span>
    </div>
  );
}

/* ============================================================
   REUSABLE COMPONENT
   ============================================================

   COMPONENT : FeatureItem

   PURPOSE
   ------------------------------------------------------------
   Displays a single room feature.

   Examples:

   ✔ Free WiFi

   ✔ Breakfast Included

   ✔ Mini Bar

   ✔ Mountain View

   This component is rendered dynamically using:

   room.features.map()

============================================================ */

  function FeatureItem({ title }) {
    return (
      <div
        className="
          flex
          items-center
          gap-1
          xl:gap-3

          rounded-xl

          border
          border-gray-200

          bg-slate-50

          px-3
          py-1

          transition-all
          duration-300

          hover:border-sky-200
          hover:bg-sky-50
        "
      >
        <div
          className="
            flex
            h-8
            w-8

            items-center
            justify-center

            rounded-full

            bg-green-100

            text-green-600

            shrink-0
          "
        >
          <FaCircleCheck className="text-xs" />
        </div>

        <span
          className="
            text-sm
            font-medium
            text-slate-700
            leading-5
          "
        >
          {title}
        </span>
      </div>
    );
  }