import {
  FaWifi,
  FaUtensils,
  FaCar,
  FaSnowflake,
  FaTv,
  FaKitchenSet,
  FaWaterLadder,
  FaPersonSwimming,
  FaSquareParking,
  FaHouse,
  FaTree,
  FaFire,
  FaShieldHalved,
  FaBottleWater,
  FaHotTubPerson,
} from "react-icons/fa6";

/* ==========================================================
   AMENITY ICONS

   Maps common amenity names to icons.

   The component still works if an amenity does not have
   a matching icon. In that case, a default house icon
   is displayed.
========================================================== */

const amenityIcons = {
  wifi: FaWifi,
  "free wifi": FaWifi,
  "wi-fi": FaWifi,

  breakfast: FaUtensils,
  "breakfast included": FaUtensils,
  restaurant: FaUtensils,
  food: FaUtensils,

  parking: FaSquareParking,
  "free parking": FaSquareParking,

  ac: FaSnowflake,
  "air conditioning": FaSnowflake,
  "air conditioner": FaSnowflake,

  tv: FaTv,
  television: FaTv,

  kitchen: FaKitchenSet,
  "fully equipped kitchen": FaKitchenSet,

  pool: FaPersonSwimming,
  swimming: FaPersonSwimming,
  "swimming pool": FaPersonSwimming,

  garden: FaTree,
  "garden view": FaTree,

  fireplace: FaFire,

  security: FaShieldHalved,
  "24/7 security": FaShieldHalved,

  water: FaBottleWater,
  "hot water": FaHotTubPerson,

  "car rental": FaCar,
  transport: FaCar,

  "private house": FaHouse,
};

/* ==========================================================
   GET AMENITY ICON
========================================================== */

function getAmenityIcon(amenity) {
  const normalizedAmenity = String(amenity || "")
    .trim()
    .toLowerCase();

  return amenityIcons[normalizedAmenity] || FaHouse;
}

/* ==========================================================
   AMENITY ITEM
========================================================== */

function AmenityItem({ amenity }) {
  const Icon = getAmenityIcon(amenity);

  return (
    <div
      className="
        flex
        items-center
        gap-4

        rounded-2xl

        border
        border-slate-200

        bg-white

        px-5
        py-4

        transition

        duration-300

        hover:border-emerald-200
        hover:bg-emerald-50/50
      "
    >
      {/* Icon */}

      <div
        className="
          flex
          h-11
          w-11
          shrink-0
          items-center
          justify-center

          rounded-xl

          bg-emerald-100

          text-emerald-700
        "
      >
        <Icon className="text-lg" />
      </div>

      {/* Name */}

      <span
        className="
          text-sm
          font-medium

          text-slate-700

          sm:text-base
        "
      >
        {amenity}
      </span>
    </div>
  );
}

/* ==========================================================
   AMENITIES COMPONENT
========================================================== */

export default function Amenities({ amenities = [] }) {
  /* --------------------------------------------------------
     Safety check

     Prevents the section from rendering if the current
     homestay does not have any amenities.
  -------------------------------------------------------- */

  if (!Array.isArray(amenities) || amenities.length === 0) {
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
          Facilities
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
          Amenities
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
          Everything you need for a comfortable and enjoyable stay.
        </p>
      </div>

      {/* ==================================================
          AMENITIES GRID
      ================================================== */}

      <div
        className="
          mt-8

          grid
          grid-cols-1

          gap-4

          sm:grid-cols-2

          lg:grid-cols-3
        "
      >
        {amenities.map((amenity, index) => (
          <AmenityItem key={`${String(amenity)}-${index}`} amenity={amenity} />
        ))}
      </div>
    </section>
  );
}
