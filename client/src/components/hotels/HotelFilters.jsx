/* ==========================================================
   HotelFilters.jsx

   Purpose:
   --------
   Displays hotel filters.

   Displays:
   • Price Range
   • Star Rating
   • Property Type
   • Amenities
   • Booking Options

   Future Backend:
   ---------------
   Filter values will be passed directly to
   MongoDB API queries.

========================================================== */

import { useState } from "react";

export default function HotelFilters() {
  const [filters, setFilters] = useState({
    maxPrice: 10000,

    stars: [],

    propertyTypes: [],

    amenities: [],

    freeCancellation: false,

    breakfastIncluded: false,

    payAtProperty: false,
  });

  /* ======================================
      Checkbox Handler
  ======================================= */

  function handleCheckbox(category, value) {
    setFilters((previous) => {
      const exists = previous[category].includes(value);

      return {
        ...previous,

        [category]: exists
          ? previous[category].filter((item) => item !== value)
          : [...previous[category], value],
      };
    });
  }

  /* ======================================
      Switch Handler
  ======================================= */

  function handleSwitch(event) {
    const { name, checked } = event.target;

    setFilters((previous) => ({
      ...previous,

      [name]: checked,
    }));
  }

  return (
    <aside
      className="
        rounded-3xl

        border
        border-slate-200

        bg-white

        p-6

        shadow-sm
      "
    >
      {/* ======================================
          Heading
      ======================================= */}

      <h2
        className="
          text-xl
          font-bold

          text-slate-900
        "
      >
        Filters
      </h2>

      {/* ======================================
          Price
      ======================================= */}

      <div className="mt-2">
        <h3
          className="
            font-semibold
            text-sm

            text-slate-800
          "
        >
          Maximum Price
        </h3>

        <input
          type="range"
          min="1000"
          max="10000"
          step="500"
          value={filters.maxPrice}
          onChange={(event) =>
            setFilters((previous) => ({
              ...previous,

              maxPrice: Number(event.target.value),
            }))
          }
          className="
            mt-4
            w-full
          "
        />

        <p
          className="
            mt-2

            text-sky-700
            font-semibold
          "
        >
          ₹{filters.maxPrice}
        </p>
      </div>

      {/* ======================================
          Star Rating
      ======================================= */}

      <div className="mt-3">
        <h3
          className="
            font-semibold
            text-sm
            text-slate-800
          "
        >
          Star Rating
        </h3>

        {[5, 4, 3].map((star) => (
          <label
            key={star}
            className="
              mt-3
              text-sm
              flex
              items-center
              gap-3

              cursor-pointer
            "
          >
            <input
              type="checkbox"
              checked={filters.stars.includes(star)}
              onChange={() => handleCheckbox("stars", star)}
            />
            {star} Star
          </label>
        ))}
      </div>

      {/* ======================================
          Property Type
      ======================================= */}

      <div className="mt-10">
        <h3
          className="
            font-semibold
            text-sm
            text-slate-800
          "
        >
          Property Type
        </h3>

        {["Hotel", "Resort", "Homestay", "Cottage"].map((type) => (
          <label
            key={type}
            className="
              mt-3
              text-sm
              flex
              items-center
              gap-3

              cursor-pointer
            "
          >
            <input
              type="checkbox"
              checked={filters.propertyTypes.includes(type)}
              onChange={() => handleCheckbox("propertyTypes", type)}
            />

            {type}
          </label>
        ))}
      </div>

      {/* ======================================
          Amenities
      ======================================= */}

      <div className="mt-10">
        <h3
          className="
            font-semibold
            text-sm
            text-slate-800
          "
        >
          Amenities
        </h3>

        {[
          "Free WiFi",
          "Breakfast Included",
          "Swimming Pool",
          "Parking",
          "Restaurant",
        ].map((item) => (
          <label
            key={item}
            className="
              mt-3
              text-sm
              flex
              items-center
              gap-3

              cursor-pointer
            "
          >
            <input
              type="checkbox"
              checked={filters.amenities.includes(item)}
              onChange={() => handleCheckbox("amenities", item)}
            />

            {item}
          </label>
        ))}
      </div>

      {/* ======================================
          Booking Options
      ======================================= */}

      <div className="mt-10">
        <h3
          className="
            font-semibold
            text-sm
            text-slate-800
          "
        >
          Booking Options
        </h3>

        <label
          className="
            mt-4
            text-sm
            flex
            items-center
            gap-3

            cursor-pointer
          "
        >
          <input
            type="checkbox"
            name="freeCancellation"
            checked={filters.freeCancellation}
            onChange={handleSwitch}
          />
          Free Cancellation
        </label>

        <label
          className="
            mt-3
            text-sm
            flex
            items-center
            gap-3

            cursor-pointer
          "
        >
          <input
            type="checkbox"
            name="breakfastIncluded"
            checked={filters.breakfastIncluded}
            onChange={handleSwitch}
          />
          Breakfast Included
        </label>

        <label
          className="
            mt-3
            text-sm
            flex
            items-center
            gap-3

            cursor-pointer
          "
        >
          <input
            type="checkbox"
            name="payAtProperty"
            checked={filters.payAtProperty}
            onChange={handleSwitch}
          />
          Pay at Property
        </label>
      </div>
    </aside>
  );
}
