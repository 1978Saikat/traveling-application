import { useState } from "react";

import {
  FaLocationDot,
  FaCalendarDays,
  FaUserGroup,
  FaHotel,
} from "react-icons/fa6";

export default function SearchHeader({
  searchCriteria,
  totalProperties,
  onSearch,
}) {
  const [isModifyOpen, setIsModifyOpen] = useState(false);

  const [formData, setFormData] = useState(searchCriteria);

  // Keep form values synchronized with URL search criteria
  const handleModify = () => {
    setFormData({ ...searchCriteria });
    setIsModifyOpen((previous) => !previous);
  };

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Submit modified search
  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      formData.checkIn &&
      formData.checkOut &&
      formData.checkOut <= formData.checkIn
    ) {
      alert("Check-out date must be after check-in date.");
      return;
    }

    onSearch({
      ...formData,
      adults: Math.max(1, Number(formData.adults) || 1),
      children: Math.max(0, Number(formData.children) || 0),
      rooms: Math.max(1, Number(formData.rooms) || 1),
    });

    setIsModifyOpen(false);
  };

  // Format date
  const formatDate = (date) => {
    if (!date) return "Not selected";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const getServiceLabel = (service) => {
    const labels = {
      all: "Hotels & Homestays",
      hotel: "Hotels & Resorts",
      homestay: "Homestays",
    };

    return labels[service] || "Hotels & Homestays";
  };

  return (
    <section className="mb-8">
      {/* Search Summary Card */}
      <div className="rounded-3xl border border-gray-200 bg-white p-4 shadow-sm">
        {/* Heading */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Available Properties
            </h1>

            <p className="mt-2 text-gray-500">
              {totalProperties} properties found for your trip
            </p>
          </div>

          <button
            type="button"
            onClick={handleModify}
            className="rounded-xl bg-sky-600 px-6 py-3 font-semibold text-white transition hover:bg-sky-700"
          >
            {isModifyOpen ? "Close Search" : "Modify Search"}
          </button>
        </div>

        {/* Search Information */}
        <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {/* Destination */}
          <div className="flex items-center gap-4 rounded-2xl bg-slate-50 p-2">
            <FaLocationDot className="text-xl text-sky-600" />

            <div>
              <p className="text-sm text-gray-500">Destination</p>
              <p className="font-medium text-sm">
                {searchCriteria.destination || "All Destinations"}
              </p>
            </div>
          </div>

          {/* Dates */}
          <div className="flex items-center gap-4 rounded-2xl bg-slate-50 p-2">
            <FaCalendarDays className="text-xl text-sky-600" />

            <div>
              <p className="text-sm text-gray-500">Stay</p>
              <p className="font-medium text-sm">
                {formatDate(searchCriteria.checkIn)}
                {" - "}
                {formatDate(searchCriteria.checkOut)}
              </p>
            </div>
          </div>

          {/* Guests */}
          <div className="flex items-center gap-4 rounded-2xl bg-slate-50 p-2">
            <FaUserGroup className="text-xl text-sky-600" />

            <div>
              <p className="text-sm text-gray-500">Guests & Rooms</p>
              <p className="font-medium text-sm">
                {searchCriteria.adults} Adults · {searchCriteria.children}{" "}
                Children · {searchCriteria.rooms} Rooms
              </p>
            </div>
          </div>

          {/* Property Type */}
          <div className="flex items-center gap-4 rounded-2xl bg-slate-50 p-2">
            <FaHotel className="text-xl text-sky-600" />

            <div>
              <p className="text-sm text-gray-500">Property Type</p>
              <p className="font-medium text-sm">
                {getServiceLabel(searchCriteria.service)}
              </p>
            </div>
          </div>
        </div>

        {/* Modify Search Form */}
        {isModifyOpen && (
          <form
            onSubmit={handleSubmit}
            className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-2"
          >
            <h2 className="mb-5 text-xl font-bold text-slate-900">
              Modify Your Search
            </h2>

            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {/* Destination */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Destination
                </label>

                <input
                  type="text"
                  name="destination"
                  value={formData.destination}
                  onChange={handleChange}
                  placeholder="Enter destination"
                  className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none focus:border-sky-500"
                />
              </div>

              {/* Check-in */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Check-in
                </label>

                <input
                  type="date"
                  name="checkIn"
                  value={formData.checkIn}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none focus:border-sky-500"
                />
              </div>

              {/* Check-out */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Check-out
                </label>

                <input
                  type="date"
                  name="checkOut"
                  min={formData.checkIn || undefined}
                  value={formData.checkOut}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none focus:border-sky-500"
                />
              </div>

              {/* Service */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Property Type
                </label>

                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none focus:border-sky-500"
                >
                  <option value="all">Hotels & Homestays</option>
                  <option value="hotel">Hotels & Resorts</option>
                  <option value="homestay">Homestays</option>
                </select>
              </div>

              {/* Adults */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Adults
                </label>

                <input
                  type="number"
                  name="adults"
                  min="1"
                  value={formData.adults}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none focus:border-sky-500"
                />
              </div>

              {/* Children */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Children
                </label>

                <input
                  type="number"
                  name="children"
                  min="0"
                  value={formData.children}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none focus:border-sky-500"
                />
              </div>

              {/* Rooms */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Rooms
                </label>

                <input
                  type="number"
                  name="rooms"
                  min="1"
                  value={formData.rooms}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none focus:border-sky-500"
                />
              </div>
            </div>

            {/* Form Actions */}
            <div className="mt-6 flex flex-wrap justify-end gap-3">
              <button
                type="button"
                onClick={handleModify}
                className="rounded-xl border border-gray-300 bg-white px-6 py-3 font-semibold text-slate-700 transition hover:bg-gray-100"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="rounded-xl bg-sky-600 px-6 py-3 font-semibold text-white transition hover:bg-sky-700"
              >
                Update Search
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
