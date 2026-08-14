import {
  FaLocationDot,
  FaStar,
  FaHotel,
  FaBed,
  FaUsers,
  FaClock,
  FaCircleCheck,
} from "react-icons/fa6";

/*
  ============================================================
  HOTEL INFO COMPONENT
  ============================================================

  Purpose:
  This component displays the primary information about a hotel.

  Data source:
  The hotel object comes directly from:

      src/data/hotels.js

  Data flow:

      hotels.js
          ↓
      HotelDetails.jsx
          ↓
      <HotelInfo hotel={hotel} />
          ↓
      This component

  IMPORTANT:
  Do not create another hotel data object inside this component.

  In the future, when we replace hotels.js with MongoDB,
  this component should continue receiving the same "hotel"
  object through props.
  ============================================================
*/

export default function HotelInfo({ hotel }) {
  /*
    ------------------------------------------------------------
    SAFETY CHECK
    ------------------------------------------------------------

    If HotelDetails.jsx does not find a hotel for the URL ID,
    there is no hotel data to display.

    HotelDetails.jsx already handles the normal "not found"
    situation, but this guard also makes this child component
    safe if it is ever reused somewhere else.
    ------------------------------------------------------------
  */

  if (!hotel) return null;

  /*
    ============================================================
    NORMALIZED HOTEL DATA
    ============================================================

    Our hotels.js structure contains nested objects.

    Example:

      hotel.rating.score
      hotel.rating.reviews
      hotel.rating.stars

    Optional chaining (?.) prevents this component from crashing
    if a particular piece of data is temporarily missing.

    The nullish coalescing operator (??) provides a sensible
    fallback value.
    ============================================================
  */

  // ------------------------------------------------------------
  // Rating information
  // ------------------------------------------------------------

  const ratingScore = hotel.rating?.score ?? 0;

  const totalReviews = hotel.rating?.reviews ?? 0;

  const starCount = hotel.rating?.stars ?? 0;

  // ------------------------------------------------------------
  // Availability information
  // ------------------------------------------------------------

  const roomsLeft = hotel.availability?.roomsLeft ?? 0;

  const availabilityStatus =
    hotel.availability?.status ?? "Availability information unavailable";

  // ------------------------------------------------------------
  // Check-in / Check-out information
  // ------------------------------------------------------------

  const checkIn = hotel.policies?.checkIn ?? "Not specified";

  const checkOut = hotel.policies?.checkOut ?? "Not specified";

  // ------------------------------------------------------------
  // Room information
  // ------------------------------------------------------------

  /*
    roomTypes is an array in hotels.js.

    Example:

      roomTypes: [
        {
          id: 1,
          name: "Deluxe Room",
          guests: 2,
          beds: "1 King Bed",
          price: 4999
        }
      ]
  */

  const roomTypes = hotel.roomTypes ?? [];

  /*
    Number of different room types offered by this property.
  */

  const totalRoomTypes = roomTypes.length;

  /*
    Find the maximum number of guests supported by any room type.

    We convert guests to Number because this keeps the calculation
    safe even if the value later comes from an API as a string.
  */

  const maximumGuests = roomTypes.reduce(
    (maximum, room) => Math.max(maximum, Number(room.guests ?? 0)),
    0,
  );

  /*
    ============================================================
    RENDER
    ============================================================
  */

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
      {/* ======================================================
          HOTEL HEADER
          ------------------------------------------------------
          Displays:
          - Property type
          - Star rating
          - Hotel name
          - Location
          - Review score
          - Review count
          - Short description
      ====================================================== */}

      <div className="flex flex-col gap-4">
        {/* ----------------------------------------------------
            PROPERTY TYPE + STAR RATING
        ---------------------------------------------------- */}

        <div className="flex flex-wrap items-center gap-3">
          {/* Property Type */}

          <span
            className="
              rounded-full
              bg-sky-100
              px-3
              py-1
              text-sm
              font-semibold
              text-sky-700
            "
          >
            {hotel.type}
          </span>

          {/* Star Rating */}

          <div className="flex items-center text-yellow-400">
            {Array.from({ length: starCount }).map((_, index) => (
              <FaStar key={index} />
            ))}
          </div>
        </div>

        {/* ----------------------------------------------------
            HOTEL NAME
        ---------------------------------------------------- */}

        <h1
          className="
            text-3xl
            font-bold
            text-slate-900

            lg:text-5xl
          "
        >
          {hotel.name}
        </h1>

        {/* ----------------------------------------------------
            HOTEL LOCATION
            ----------------------------------------------------

            location is an object in hotels.js:

              location: {
                city,
                state,
                country,
                address,
                coordinates
              }

            Therefore we must NOT render:

              {hotel.location}

            because that would try to render the entire object.

            Instead we render individual properties.
        ---------------------------------------------------- */}

        <div
          className="
            flex
            items-center
            gap-2
            text-gray-600
          "
        >
          <FaLocationDot className="text-sky-600" />

          <span>
            {hotel.location?.city}, {hotel.location?.state}
          </span>
        </div>

        {/* ----------------------------------------------------
            RATING SUMMARY
        ---------------------------------------------------- */}

        <div className="flex flex-wrap items-center gap-4">
          {/* Numeric Rating */}

          <div
            className="
              rounded-xl
              bg-green-600
              px-4
              py-2
              text-xl
              font-bold
              text-white
            "
          >
            {ratingScore}
          </div>

          {/* Rating Text + Review Count */}

          <div>
            <p className="font-semibold text-slate-900">
              {getRatingLabel(ratingScore)}
            </p>

            <p className="text-sm text-gray-500">
              {totalReviews.toLocaleString("en-IN")} verified reviews
            </p>
          </div>
        </div>

        {/* ----------------------------------------------------
            SHORT DESCRIPTION
        ---------------------------------------------------- */}

        <p className="leading-8 text-gray-600">{hotel.shortDescription}</p>
      </div>

      {/* ======================================================
          PROPERTY SUMMARY
          ------------------------------------------------------

          We intentionally use information that actually exists
          in hotels.js.

          We do NOT use:

            hotel.bedrooms
            hotel.bathrooms
            hotel.roomSize

          because those fields are not part of our current
          common hotel data model.
      ====================================================== */}

      <div
        className="
          mt-6
          grid
          gap-4

          grid-cols-1
          sm:grid-cols-2
          xl:grid-cols-4
        "
      >
        {/* Property Type */}

        <InfoCard icon={<FaHotel />} title="Property Type" value={hotel.type} />

        {/* Number of Room Types */}

        <InfoCard icon={<FaBed />} title="Room Types" value={totalRoomTypes} />

        {/* Maximum Guests */}

        <InfoCard
          icon={<FaUsers />}
          title="Max Guests"
          value={maximumGuests || "N/A"}
        />

        {/* Available Rooms */}

        <InfoCard
          icon={<FaCircleCheck />}
          title="Availability"
          value={roomsLeft > 0 ? `${roomsLeft} Rooms` : "Sold Out"}
        />
      </div>

      {/* ======================================================
          HOTEL POLICIES + AVAILABILITY
          ------------------------------------------------------

          These values come from:

            hotel.policies
            hotel.availability
      ====================================================== */}

      <div
        className="
          mt-5
          grid
          gap-4

          md:grid-cols-2
          xl:grid-cols-3
        "
      >
        {/* ----------------------------------------------------
            CHECK-IN / CHECK-OUT
        ---------------------------------------------------- */}

        <SmallCard
          icon={<FaClock />}
          title="Check-in / Check-out"
          value={`${checkIn} • ${checkOut}`}
        />

        {/* ----------------------------------------------------
            AVAILABILITY STATUS
        ---------------------------------------------------- */}

        <SmallCard
          icon={<FaCircleCheck />}
          title="Availability"
          value={availabilityStatus}
          green={roomsLeft > 0}
        />

        {/* ----------------------------------------------------
            CANCELLATION
        ---------------------------------------------------- */}

        <SmallCard
          icon={<FaCircleCheck />}
          title="Cancellation"
          value={
            hotel.policies?.freeCancellation
              ? "Free Cancellation"
              : "Cancellation Policy Applies"
          }
          green={Boolean(hotel.policies?.freeCancellation)}
        />
      </div>

      {/* ======================================================
          BOOKING BENEFITS
          ------------------------------------------------------

          These benefits are controlled by boolean values inside:

            hotel.policies
      ====================================================== */}

      <div className="mt-6 flex flex-wrap gap-6">
        {/* Free Cancellation */}

        {hotel.policies?.freeCancellation && (
          <Benefit text="Free Cancellation" />
        )}

        {/* Breakfast Included */}

        {hotel.policies?.breakfastIncluded && (
          <Benefit text="Breakfast Included" />
        )}

        {/* Pay at Property */}

        {hotel.policies?.payAtProperty && <Benefit text="Pay at Property" />}
      </div>
    </section>
  );
}

/*
  ============================================================
  INFO CARD
  ============================================================

  Small reusable card used for the property summary.

  Example:

    Property Type → Hotel
    Room Types    → 2
    Max Guests    → 4
    Availability  → 2 Rooms
  ============================================================
*/

function InfoCard({ icon, title, value }) {
  return (
    <div
      className="
        rounded-2xl
        border
        border-gray-200
        bg-slate-50
        px-4
        py-3

        transition

        hover:border-sky-200
        hover:bg-white
      "
    >
      <div className="flex items-center gap-3">
        {/* Icon */}

        <div
          className="
            flex
            h-9
            w-9
            shrink-0
            items-center
            justify-center
            rounded-xl
            bg-sky-100
            text-sky-600
          "
        >
          {icon}
        </div>

        {/* Title + Value */}

        <div>
          <p className="text-sm text-gray-500">{title}</p>

          <h3 className="text-lg font-semibold text-slate-900">{value}</h3>
        </div>
      </div>
    </div>
  );
}

/*
  ============================================================
  SMALL CARD
  ============================================================

  Used for secondary hotel information such as:

    Check-in / Check-out
    Availability
    Cancellation

  The "green" prop controls whether the value is displayed
  using the positive/available styling.
  ============================================================
*/

function SmallCard({ icon, title, value, green = false }) {
  return (
    <div
      className="
        flex
        items-center
        gap-3

        rounded-2xl
        border
        border-gray-200

        bg-white

        p-4
      "
    >
      {/* Icon */}

      <div
        className={`
          flex
          h-10
          w-10
          shrink-0
          items-center
          justify-center
          rounded-full

          ${green ? "bg-green-100 text-green-600" : "bg-sky-100 text-sky-600"}
        `}
      >
        {icon}
      </div>

      {/* Title + Value */}

      <div>
        <p className="text-sm text-gray-500">{title}</p>

        <p
          className={`
            font-semibold

            ${green ? "text-green-700" : "text-slate-900"}
          `}
        >
          {value}
        </p>
      </div>
    </div>
  );
}

/*
  ============================================================
  BENEFIT
  ============================================================

  Reusable display for positive booking benefits.

  Examples:

    ✓ Free Cancellation
    ✓ Breakfast Included
    ✓ Pay at Property
  ============================================================
*/

function Benefit({ text }) {
  return (
    <div className="flex items-center gap-2 text-green-600">
      <FaCircleCheck />

      <span className="font-medium">{text}</span>
    </div>
  );
}

/*
  ============================================================
  RATING LABEL
  ============================================================

  Converts the numeric rating into a human-readable label.

  Example:

    9.5 → Exceptional
    8.8 → Excellent
    7.5 → Very Good
    6.5 → Good
  ============================================================
*/

function getRatingLabel(score) {
  if (score >= 9) return "Exceptional";

  if (score >= 8) return "Excellent";

  if (score >= 7) return "Very Good";

  if (score >= 6) return "Good";

  return "Rated";
}
