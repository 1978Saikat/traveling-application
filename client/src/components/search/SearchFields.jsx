import { useState } from "react";

export const defaultSearchValues = {
  destination: "",
  checkIn: "",
  checkOut: "",
  adults: 2,
  children: 0,
  rooms: 1,
  service: "all",
};

export default function SearchFields({
  values,
  onChange,
  onSubmit,
  buttonText = "Search",
  compact = false,
}) {
  const [error, setError] = useState("");

  const today = new Date().toISOString().split("T")[0];

  const handleChange = (e) => {
    const { name, value } = e.target;

    onChange({
      ...values,
      [name]: ["adults", "children", "rooms"].includes(name)
        ? Number(value)
        : value,
    });

    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!values.destination.trim()) {
      setError("Please enter your destination.");
      return;
    }

    if (values.checkIn && values.checkIn < today) {
      setError("Check-in date cannot be in the past.");
      return;
    }

    if (
      values.checkIn &&
      values.checkOut &&
      values.checkOut <= values.checkIn
    ) {
      setError("Check-out must be after check-in.");
      return;
    }

    if (values.adults < 1 || values.rooms < 1) {
      setError("Please select at least one adult and one room.");
      return;
    }

    setError("");
    onSubmit();
  };

  const inputClass = `
    mt-2
    w-full
    rounded-lg
    border
    border-slate-200
    bg-white
    px-3
    py-3
    text-sm
    text-slate-800
    outline-none
    transition
    focus:border-sky-500
    focus:ring-2
    focus:ring-sky-100
  `;

  return (
    <form onSubmit={handleSubmit}>
      <div
        className={`
          grid
          grid-cols-1
          gap-4
          md:grid-cols-2
          ${compact ? "" : "xl:grid-cols-2"}
        `}
      >
        {/* Destination */}
        <div>
          <label
            htmlFor="destination"
            className="text-sm font-semibold text-slate-700"
          >
            Destination
          </label>

          <input
            id="destination"
            type="text"
            name="destination"
            value={values.destination}
            onChange={handleChange}
            placeholder="Where are you going?"
            className={inputClass}
            autoComplete="off"
          />
        </div>

        {/* Check-in */}
        <div>
          <label
            htmlFor="checkIn"
            className="text-sm font-semibold text-slate-700"
          >
            Check-in
          </label>

          <input
            id="checkIn"
            type="date"
            name="checkIn"
            min={today}
            value={values.checkIn}
            onChange={handleChange}
            className={inputClass}
          />
        </div>

        {/* Check-out */}
        <div>
          <label
            htmlFor="checkOut"
            className="text-sm font-semibold text-slate-700"
          >
            Check-out
          </label>

          <input
            id="checkOut"
            type="date"
            name="checkOut"
            min={values.checkIn || today}
            value={values.checkOut}
            onChange={handleChange}
            className={inputClass}
          />
        </div>

        {/* Adults */}
        <div>
          <label
            htmlFor="adults"
            className="text-sm font-semibold text-slate-700"
          >
            Adults
          </label>

          <input
            id="adults"
            type="number"
            name="adults"
            min="1"
            max="20"
            value={values.adults}
            onChange={handleChange}
            className={inputClass}
          />
        </div>

        {/* Children */}
        <div>
          <label
            htmlFor="children"
            className="text-sm font-semibold text-slate-700"
          >
            Children
          </label>

          <input
            id="children"
            type="number"
            name="children"
            min="0"
            max="20"
            value={values.children}
            onChange={handleChange}
            className={inputClass}
          />
        </div>

        {/* Rooms */}
        <div>
          <label
            htmlFor="rooms"
            className="text-sm font-semibold text-slate-700"
          >
            Rooms
          </label>

          <input
            id="rooms"
            type="number"
            name="rooms"
            min="1"
            max="10"
            value={values.rooms}
            onChange={handleChange}
            className={inputClass}
          />
        </div>

        {/* Property Type */}
        <div className="md:col-span-2">
          <label
            htmlFor="service"
            className="text-sm font-semibold text-slate-700"
          >
            Property Type
          </label>

          <select
            id="service"
            name="service"
            value={values.service}
            onChange={handleChange}
            className={inputClass}
          >
            <option value="all">All Properties</option>
            <option value="hotel">Hotels</option>
            <option value="homestay">Homestays</option>
          </select>
        </div>
      </div>

      {error && (
        <p className="mt-3 text-sm font-medium text-red-600" role="alert">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="
          mt-5
          w-full
          rounded-xl
          bg-sky-600
          px-6
          py-3.5
          font-semibold
          text-white
          transition
          hover:bg-sky-700
          focus:outline-none
          focus:ring-2
          focus:ring-sky-500
          focus:ring-offset-2
        "
      >
        {buttonText}
      </button>
    </form>
  );
}
