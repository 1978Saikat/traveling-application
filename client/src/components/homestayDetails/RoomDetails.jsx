import {
  FaBed,
  FaUsers,
  FaRulerCombined,
  FaCheck,
  FaStar,
  FaArrowRight,
} from "react-icons/fa6";

/* ==========================================================
   ROOM DETAILS

   Displays the available room/accommodation types for
   the currently selected homestay.

   Data source:

   homestay.roomTypes

   Example:

   <RoomDetails rooms={homestay.roomTypes || []} />

   This component does not fetch data.
========================================================== */

export default function RoomDetails({ rooms = [] }) {
  /* ========================================================
     SAFETY CHECK
  ======================================================== */

  if (!Array.isArray(rooms) || rooms.length === 0) {
    return null;
  }

  return (
    <section
      className="
        rounded-3xl
        border
        border-slate-200
        bg-white
        p-6
        shadow-sm
        sm:p-8
      "
    >
      {/* ==================================================
          SECTION HEADER
      ================================================== */}

      <div>
        <p
          className="
            text-sm
            font-semibold
            uppercase
            tracking-wider
            text-emerald-600
          "
        >
          Accommodation
        </p>

        <h2
          className="
            mt-2
            text-2xl
            font-bold
            text-slate-900
            sm:text-3xl
          "
        >
          Choose Your Room
        </h2>

        <p
          className="
            mt-3
            max-w-2xl
            text-sm
            leading-6
            text-slate-600
            sm:text-base
          "
        >
          Select the accommodation that best suits your stay.
        </p>
      </div>

      {/* ==================================================
          ROOM LIST
      ================================================== */}

      <div className="mt-8 space-y-6">
        {rooms.map((room) => (
          <RoomCard key={room.id} room={room} />
        ))}
      </div>
    </section>
  );
}

/* ==========================================================
   ROOM CARD
========================================================== */

function RoomCard({ room }) {
  if (!room) {
    return null;
  }

  /* ========================================================
     PRICE DATA
  ======================================================== */

  const currentPrice = Number(room.price) || 0;

  const originalPrice = Number(room.originalPrice) || 0;

  const calculatedSavings =
    originalPrice > currentPrice ? originalPrice - currentPrice : 0;

  const savings =
    room.discount && calculatedSavings > 0
      ? calculatedSavings
      : calculatedSavings;

  /* ========================================================
     ROOM DATA
  ======================================================== */

  const guests = room.guests ?? 0;

  const beds = room.beds || "Bed information unavailable";

  const size = room.size || "Size unavailable";

  const roomsLeft = room.roomsLeft ?? 0;

  const features = Array.isArray(room.features) ? room.features : [];

  return (
    <article
      className="
        overflow-hidden
        rounded-2xl
        border
        border-slate-200
        bg-white

        transition
        duration-300

        hover:border-emerald-200
        hover:shadow-md
      "
    >
      <div
        className="
          grid
          lg:grid-cols-[280px_minmax(0,1fr)]
        "
      >
        {/* ==================================================
            IMAGE
        ================================================== */}

        <div
          className="
            relative
            h-60
            overflow-hidden
            lg:h-full
            lg:min-h-[300px]
          "
        >
          {room.image ? (
            <img
              src={room.image}
              alt={room.name || "Homestay room"}
              loading="lazy"
              className="
                h-full
                w-full
                object-cover
                transition-transform
                duration-500
                hover:scale-105
              "
            />
          ) : (
            <div
              className="
                flex
                h-full
                min-h-[240px]
                items-center
                justify-center
                bg-slate-100
                text-slate-400
              "
            >
              <FaBed className="text-4xl" />
            </div>
          )}

          {/* Popular Badge */}

          {room.popular && (
            <span
              className="
                absolute
                left-4
                top-4
                inline-flex
                items-center
                gap-2
                rounded-full
                bg-amber-500
                px-3
                py-2
                text-xs
                font-bold
                text-white
                shadow-sm
              "
            >
              <FaStar />
              Popular Choice
            </span>
          )}
        </div>

        {/* ==================================================
            ROOM INFORMATION
        ================================================== */}

        <div className="flex flex-col p-6 sm:p-7">
          {/* ----------------------------------------------
              HEADER
          ---------------------------------------------- */}

          <div
            className="
              flex
              flex-col
              gap-3
              sm:flex-row
              sm:items-start
              sm:justify-between
            "
          >
            <div>
              <h3
                className="
                  text-xl
                  font-bold
                  text-slate-900
                  sm:text-2xl
                "
              >
                {room.name}
              </h3>

              {room.popular && (
                <p
                  className="
                    mt-2
                    text-sm
                    font-medium
                    text-emerald-600
                  "
                >
                  Highly preferred by guests
                </p>
              )}
            </div>

            {/* Availability */}

            <div
              className={`
                shrink-0
                rounded-full
                px-3
                py-2
                text-xs
                font-semibold
                ${
                  roomsLeft <= 2
                    ? "bg-red-50 text-red-600"
                    : "bg-emerald-50 text-emerald-700"
                }
              `}
            >
              {roomsLeft > 0
                ? `${roomsLeft} room${roomsLeft > 1 ? "s" : ""} left`
                : "Availability unavailable"}
            </div>
          </div>

          {/* ----------------------------------------------
              ROOM DETAILS
          ---------------------------------------------- */}

          <div
            className="
              mt-6
              grid
              grid-cols-1
              gap-3
              sm:grid-cols-3
            "
          >
            {/* Guests */}

            <div
              className="
                flex
                items-center
                gap-3
                rounded-xl
                bg-slate-50
                px-4
                py-3
              "
            >
              <FaUsers className="text-emerald-600" />

              <div>
                <p className="text-xs text-slate-500">Guests</p>

                <p className="text-sm font-semibold text-slate-800">{guests}</p>
              </div>
            </div>

            {/* Beds */}

            <div
              className="
                flex
                items-center
                gap-3
                rounded-xl
                bg-slate-50
                px-4
                py-3
              "
            >
              <FaBed className="text-emerald-600" />

              <div>
                <p className="text-xs text-slate-500">Beds</p>

                <p className="text-sm font-semibold text-slate-800">{beds}</p>
              </div>
            </div>

            {/* Size */}

            <div
              className="
                flex
                items-center
                gap-3
                rounded-xl
                bg-slate-50
                px-4
                py-3
              "
            >
              <FaRulerCombined className="text-emerald-600" />

              <div>
                <p className="text-xs text-slate-500">Room Size</p>

                <p className="text-sm font-semibold text-slate-800">{size}</p>
              </div>
            </div>
          </div>

          {/* ----------------------------------------------
              FEATURES
          ---------------------------------------------- */}

          {features.length > 0 && (
            <div className="mt-6">
              <h4
                className="
                  text-sm
                  font-semibold
                  text-slate-900
                "
              >
                Room Features
              </h4>

              <div
                className="
                  mt-3
                  grid
                  grid-cols-1
                  gap-2
                  sm:grid-cols-2
                "
              >
                {features.map((feature, index) => (
                  <div
                    key={`${feature}-${index}`}
                    className="
                      flex
                      items-center
                      gap-2
                      text-sm
                      text-slate-600
                    "
                  >
                    <FaCheck
                      className="
                        shrink-0
                        text-emerald-600
                      "
                    />

                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ----------------------------------------------
              PRICE + ACTION
          ---------------------------------------------- */}

          <div
            className="
              mt-7
              flex
              flex-col
              gap-5
              border-t
              border-slate-200
              pt-6
              sm:flex-row
              sm:items-end
              sm:justify-between
            "
          >
            {/* Price */}

            <div>
              <p className="text-xs text-slate-500">Starting from</p>

              <div
                className="
                  mt-1
                  flex
                  flex-wrap
                  items-baseline
                  gap-3
                "
              >
                <span
                  className="
                    text-2xl
                    font-bold
                    text-slate-900
                  "
                >
                  ₹{currentPrice.toLocaleString()}
                </span>

                {originalPrice > currentPrice && (
                  <span
                    className="
                      text-sm
                      text-slate-400
                      line-through
                    "
                  >
                    ₹{originalPrice.toLocaleString()}
                  </span>
                )}
              </div>

              <p className="mt-1 text-xs text-slate-500">per night</p>

              {savings > 0 && (
                <p
                  className="
                    mt-1
                    text-sm
                    font-medium
                    text-emerald-600
                  "
                >
                  Save ₹{savings.toLocaleString()}
                </p>
              )}
            </div>

            {/* Action */}

            <button
              type="button"
              disabled={roomsLeft === 0}
              className="
                inline-flex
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
                hover:shadow-lg
                disabled:cursor-not-allowed
                disabled:bg-slate-300
              "
            >
              {roomsLeft > 0 ? "Select Room" : "Unavailable"}

              {roomsLeft > 0 && <FaArrowRight />}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
