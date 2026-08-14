import {
  FaWifi,
  FaCar,
  FaUtensils,
  FaMountain,
  FaSpa,
  FaPersonSwimming,
  FaDumbbell,
  FaBellConcierge,
  FaPlane,
  FaPeopleGroup,
  FaWineGlass,
  FaClock,
  FaShirt,
  FaBriefcase,
  FaMugHot,
  FaSnowflake,
  FaHotel,
} from "react-icons/fa6";

/*
============================================================
AMENITIES COMPONENT
------------------------------------------------------------
This component displays all amenities available at the hotel.

Data comes from:
    src/data/hotels.js

Expected usage from HotelDetails.jsx:

    <Amenities amenities={hotel.amenities} />

Example data:

    amenities: [
      "Free WiFi",
      "Free Parking",
      "Restaurant",
      "Spa & Wellness",
      "Swimming Pool",
      "Fitness Center",
      "Mountain View",
      "Room Service",
      "Airport Shuttle",
      "Family Rooms",
      "Bar",
      "24 Hour Front Desk",
      "Laundry Service",
      "Business Centre",
      "Breakfast Included",
      "Air Conditioning",
    ]

This component does NOT contain hotel-specific data.
It only receives the amenities array through props.
============================================================
*/

export default function Amenities({ amenities = [] }) {
  /*
  ==========================================================
  HANDLE EMPTY AMENITIES
  ----------------------------------------------------------
  If a hotel does not have any amenities, we don't render
  an empty section.
  ==========================================================
  */

  if (!amenities.length) {
    return null;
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
      {/* ====================================================
          SECTION HEADER
      ==================================================== */}

      <div>
        <h2 className="text-2xl font-bold text-slate-900 lg:text-3xl">
          Amenities & Facilities
        </h2>

        <p className="mt-2 text-gray-500">
          Everything you need for a comfortable and relaxing stay.
        </p>
      </div>

      {/* ====================================================
          AMENITIES GRID
      ==================================================== */}

      <div
        className="
          mt-6
          grid
          grid-cols-1
          gap-3

          sm:grid-cols-3
          lg:grid-cols-2
        "
      >
        {amenities.map((amenity) => (
          <AmenityItem key={amenity} amenity={amenity} />
        ))}
      </div>
    </section>
  );
}

/*
============================================================
AMENITY ITEM
------------------------------------------------------------
Responsible for displaying one individual amenity.

Example:

    Free WiFi

    [ WiFi icon ] Free WiFi
============================================================
*/

function AmenityItem({ amenity }) {
  /*
  ==========================================================
  GET ICON
  ----------------------------------------------------------
  The icon is selected based on the amenity name.

  If a new amenity is added to hotels.js and no specific
  icon exists here, getAmenityIcon() returns a default icon.
  ==========================================================
  */

  const icon = getAmenityIcon(amenity);

  return (
    <div
      className="
        flex
        items-center
        gap-3

        rounded-2xl
        border
        border-gray-200

        bg-slate-50

        px-4
        py-4

        transition
        duration-200

        hover:border-sky-200
        hover:bg-sky-50
      "
    >
      {/* Amenity Icon */}

      <div
        className="
          flex
          h-10
          w-10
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

      {/* Amenity Name */}

      <span
        className="
          text-sm
          font-medium
          leading-5
          text-slate-700
        "
      >
        {amenity}
      </span>
    </div>
  );
}

/*
============================================================
AMENITY ICON MAPPING
------------------------------------------------------------
This function converts the amenity name from hotels.js
into the appropriate React Icon.

Important:
The DATA remains in hotels.js.

This function only controls the presentation/icon.

Example:

    "Free WiFi"       → FaWifi
    "Free Parking"    → FaCar
    "Restaurant"      → FaUtensils
============================================================
*/

function getAmenityIcon(amenity) {
  const normalizedAmenity = amenity.toLowerCase();

  /*
  ----------------------------------------------------------
  INTERNET / WIFI
  ----------------------------------------------------------
  */

  if (normalizedAmenity.includes("wifi")) {
    return <FaWifi />;
  }

  /*
  ----------------------------------------------------------
  PARKING / CAR
  ----------------------------------------------------------
  */

  if (
    normalizedAmenity.includes("parking") ||
    normalizedAmenity.includes("car")
  ) {
    return <FaCar />;
  }

  /*
  ----------------------------------------------------------
  RESTAURANT / DINING
  ----------------------------------------------------------
  */

  if (
    normalizedAmenity.includes("restaurant") ||
    normalizedAmenity.includes("dining")
  ) {
    return <FaUtensils />;
  }

  /*
  ----------------------------------------------------------
  SPA / WELLNESS
  ----------------------------------------------------------
  */

  if (
    normalizedAmenity.includes("spa") ||
    normalizedAmenity.includes("wellness")
  ) {
    return <FaSpa />;
  }

  /*
  ----------------------------------------------------------
  SWIMMING POOL
  ----------------------------------------------------------
  */

  if (
    normalizedAmenity.includes("pool") ||
    normalizedAmenity.includes("swimming")
  ) {
    return <FaPersonSwimming />;
  }

  /*
  ----------------------------------------------------------
  FITNESS
  ----------------------------------------------------------
  */

  if (
    normalizedAmenity.includes("fitness") ||
    normalizedAmenity.includes("gym")
  ) {
    return <FaDumbbell />;
  }

  /*
  ----------------------------------------------------------
  MOUNTAIN / VIEW
  ----------------------------------------------------------
  */

  if (
    normalizedAmenity.includes("mountain") ||
    normalizedAmenity.includes("view")
  ) {
    return <FaMountain />;
  }

  /*
  ----------------------------------------------------------
  ROOM SERVICE
  ----------------------------------------------------------
  */

  if (
    normalizedAmenity.includes("room service") ||
    normalizedAmenity.includes("concierge")
  ) {
    return <FaBellConcierge />;
  }

  /*
  ----------------------------------------------------------
  AIRPORT SHUTTLE
  ----------------------------------------------------------
  */

  if (
    normalizedAmenity.includes("airport") ||
    normalizedAmenity.includes("shuttle")
  ) {
    return <FaPlane />;
  }

  /*
  ----------------------------------------------------------
  FAMILY ROOMS
  ----------------------------------------------------------
  */

  if (
    normalizedAmenity.includes("family") ||
    normalizedAmenity.includes("children")
  ) {
    return <FaPeopleGroup />;
  }

  /*
  ----------------------------------------------------------
  BAR
  ----------------------------------------------------------
  */

  if (
    normalizedAmenity.includes("bar") ||
    normalizedAmenity.includes("alcohol")
  ) {
    return <FaWineGlass />;
  }

  /*
  ----------------------------------------------------------
  FRONT DESK
  ----------------------------------------------------------
  */

  if (
    normalizedAmenity.includes("front desk") ||
    normalizedAmenity.includes("24 hour")
  ) {
    return <FaClock />;
  }

  /*
  ----------------------------------------------------------
  LAUNDRY
  ----------------------------------------------------------
  */

  if (
    normalizedAmenity.includes("laundry") ||
    normalizedAmenity.includes("washing")
  ) {
    return <FaShirt />;
  }

  /*
  ----------------------------------------------------------
  BUSINESS FACILITIES
  ----------------------------------------------------------
  */

  if (
    normalizedAmenity.includes("business") ||
    normalizedAmenity.includes("meeting")
  ) {
    return <FaBriefcase />;
  }

  /*
  ----------------------------------------------------------
  BREAKFAST
  ----------------------------------------------------------
  */

  if (normalizedAmenity.includes("breakfast")) {
    return <FaMugHot />;
  }

  /*
  ----------------------------------------------------------
  AIR CONDITIONING
  ----------------------------------------------------------
  */

  if (
    normalizedAmenity.includes("air conditioning") ||
    normalizedAmenity.includes("ac")
  ) {
    return <FaSnowflake />;
  }

  /*
  ----------------------------------------------------------
  DEFAULT ICON
  ----------------------------------------------------------
  If a future amenity does not have a specific icon mapping,
  use a simple hotel icon rather than breaking the UI.
  ----------------------------------------------------------
  */

  return <FaHotel />;
}
