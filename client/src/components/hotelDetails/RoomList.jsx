import {
  FaBed,
  FaUsers,
  FaRulerCombined,
  FaCheck,
  FaStar,
} from "react-icons/fa6";

/*
==========================================================
RoomList.jsx

Purpose:
--------
Display all available room types for the selected hotel.

Data Source:
------------
The component receives the complete selected hotel object
from HotelDetails.jsx.

The room information comes from:

    hotel.roomTypes

This follows the new merged hotel data architecture in:

    src/data/hotels.js

Important:
----------
Do NOT use hotelDetails.js here.
That file has been removed from the project.
==========================================================
*/

export default function RoomList({ hotel }) {
  /*
  --------------------------------------------------------
  SAFETY CHECK
  --------------------------------------------------------
  If no hotel is supplied, there is nothing to render.
  --------------------------------------------------------
  */

  if (!hotel) return null;

  /*
  --------------------------------------------------------
  ROOM TYPES
  --------------------------------------------------------
  Read the room types directly from the selected hotel.

  Using ?? [] prevents the component from crashing if
  roomTypes is temporarily missing from the data.
  --------------------------------------------------------
  */

  const roomTypes = hotel.roomTypes ?? [];

  /*
  --------------------------------------------------------
  EMPTY STATE
  --------------------------------------------------------
  If the hotel has no room types, show a useful message
  instead of rendering an empty section.
  --------------------------------------------------------
  */

  if (!roomTypes.length) {
    return (
      <section
        className="
          rounded-3xl
          border
          border-gray-200
          bg-white
          p-6
          shadow-sm
          md:p-8
        "
      >
        <h2 className="text-2xl font-bold text-slate-900">Available Rooms</h2>

        <p className="mt-3 text-gray-500">
          Room information is currently unavailable for this property.
        </p>
      </section>
    );
  }

  return (
    <section
      className="
        rounded-3xl
        border
        border-gray-200
        bg-white
        p-5
        shadow-sm
        md:p-6
        lg:p-8
      "
    >
      {/* ==================================================
          SECTION HEADER
      ================================================== */}

      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">
          Available Rooms
        </h2>

        <p className="mt-2 text-gray-500">
          Choose a room that best suits your stay.
        </p>
      </div>

      {/* ==================================================
          ROOM LIST
      ================================================== */}

      <div className="space-y-6">
        {roomTypes.map((room) => (
          <RoomCard key={room.id} room={room} />
        ))}
      </div>
    </section>
  );
}

/*
==========================================================
ROOM CARD

Displays one individual room type.

Expected room structure:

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
  features
}

The exact field names should match roomTypes in
src/data/hotels.js.
==========================================================
*/

function RoomCard({ room }) {
  /*
  --------------------------------------------------------
  SAFE VALUES
  --------------------------------------------------------
  These defaults prevent the UI from crashing when an
  optional field is missing.
  --------------------------------------------------------
  */

  const price = Number(room.price ?? 0);

  const originalPrice = Number(room.originalPrice ?? 0);

  const roomsLeft = Number(room.roomsLeft ?? 0);

  const features = room.features ?? [];

  return (
    <article
      className="
        overflow-hidden
        rounded-3xl
        border
        border-gray-200
        bg-white

        transition
        duration-300

        hover:border-sky-200
        hover:shadow-lg
      "
    >
      {/* ==================================================
          ROOM CONTENT
      ================================================== */}

      <div
        className="
          grid
          lg:grid-cols-[280px_minmax(0,1fr)_220px]
        "
      >
        {/* ==================================================
            ROOM IMAGE
        ================================================== */}

        <div className="relative h-56 lg:h-full lg:min-h-[260px]">
          <img
            src={room.image}
            alt={room.name}
            className="
              h-full
              w-full
              object-cover

              transition
              duration-500

              hover:scale-105
            "
          />

          {/* Popular Badge */}

          {room.popular && (
            <span
              className="
                absolute
                left-4
                top-4

                rounded-full

                bg-sky-600

                px-3
                py-1.5

                text-xs
                font-semibold
                text-white
              "
            >
              Popular Choice
            </span>
          )}

          {/* Rooms Left */}

          {roomsLeft > 0 && roomsLeft <= 2 && (
            <span
              className="
                absolute
                bottom-4
                left-4

                rounded-full

                bg-red-600

                px-3
                py-1.5

                text-xs
                font-semibold
                text-white
              "
            >
              Only {roomsLeft} left
            </span>
          )}
        </div>

        {/* ==================================================
            ROOM INFORMATION
        ================================================== */}

        <div className="p-5 md:p-6">
          {/* Room Name */}

          <div className="flex flex-wrap items-start justify-between gap-3">
            <h3 className="text-xl font-bold text-slate-900 md:text-2xl">
              {room.name}
            </h3>

            {room.popular && (
              <div className="flex items-center gap-1 text-sm font-medium text-yellow-500">
                <FaStar />
                <span>Popular</span>
              </div>
            )}
          </div>

          {/* ==================================================
              ROOM BASIC INFORMATION
          ================================================== */}

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {/* Bed */}

            {room.bed && (
              <RoomMeta icon={<FaBed />} label="Bed" value={room.bed} />
            )}

            {/* Guests */}

            {room.guests && (
              <RoomMeta icon={<FaUsers />} label="Guests" value={room.guests} />
            )}

            {/* Size */}

            {room.size && (
              <RoomMeta
                icon={<FaRulerCombined />}
                label="Size"
                value={room.size}
              />
            )}
          </div>

          {/* ==================================================
              ROOM FEATURES
          ================================================== */}

          {features.length > 0 && (
            <div className="mt-6">
              <h4 className="text-sm font-semibold text-slate-900">
                Room Features
              </h4>

              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {features.map((feature) => (
                  <div
                    key={feature}
                    className="
                      flex
                      items-center
                      gap-2

                      text-sm
                      text-gray-600
                    "
                  >
                    <FaCheck className="shrink-0 text-green-600" />

                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* ==================================================
            PRICE SECTION
        ================================================== */}

        <div
          className="
            flex
            flex-col
            justify-between

            border-t
            border-gray-200

            p-5

            lg:border-l
            lg:border-t-0
            lg:p-6
          "
        >
          {/* Price */}

          <div>
            <p className="text-sm text-gray-500">Per Night</p>

            {/* Original Price */}

            {originalPrice > price && (
              <p
                className="
                  mt-2
                  text-sm
                  text-gray-400
                  line-through
                "
              >
                ₹{originalPrice.toLocaleString("en-IN")}
              </p>
            )}

            {/* Current Price */}

            <p className="mt-1 text-3xl font-bold text-slate-900">
              ₹{price.toLocaleString("en-IN")}
            </p>

            {/* Discount */}

            {room.discount > 0 && (
              <p className="mt-1 text-sm font-semibold text-green-600">
                {room.discount}% off
              </p>
            )}
          </div>

          {/* ==================================================
              ROOM AVAILABILITY
          ================================================== */}

          <div className="mt-5">
            {roomsLeft > 0 ? (
              <p className="text-sm font-medium text-red-600">
                Only {roomsLeft} {roomsLeft === 1 ? "room" : "rooms"} left
              </p>
            ) : (
              <p className="text-sm font-medium text-gray-500">
                Currently unavailable
              </p>
            )}
          </div>

          {/* ==================================================
              SELECT ROOM BUTTON
          ================================================== */}

          <button
            type="button"
            disabled={roomsLeft === 0}
            className="
              mt-5

              w-full

              rounded-xl

              bg-sky-600

              px-4
              py-3

              font-semibold
              text-white

              transition

              hover:bg-sky-700

              disabled:cursor-not-allowed
              disabled:bg-gray-300
            "
          >
            {roomsLeft > 0 ? "Select Room" : "Unavailable"}
          </button>
        </div>
      </div>
    </article>
  );
}

/*
==========================================================
ROOM META

Reusable small information block used for:

• Bed
• Guests
• Room Size
==========================================================
*/

function RoomMeta({ icon, label, value }) {
  return (
    <div
      className="
        flex
        items-center
        gap-3

        rounded-xl
        bg-slate-50

        px-3
        py-3
      "
    >
      <div className="text-sky-600">{icon}</div>

      <div className="min-w-0">
        <p className="text-xs text-gray-500">{label}</p>

        <p className="truncate text-sm font-semibold text-slate-900">{value}</p>
      </div>
    </div>
  );
}
