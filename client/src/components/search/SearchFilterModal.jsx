import { XMarkIcon } from "@heroicons/react/24/outline";

import DestinationInput from "./DestinationInput";
import DateSelector from "./DateSelector";
import GuestSelector from "./GuestSelector";
import ServiceSelector from "./ServiceSelector";

export default function SearchFilterModal({
  isOpen,
  onClose,
  values,
  onChange,
  onSubmit,
}) {
  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit();
  };

  const handleGuestChange = (name, value) => {
    onChange({
      ...values,
      [name]: value === "" ? "" : Number(value),
    });
  };

  const handleDateChange = (name, value) => {
    onChange({
      ...values,
      [name]: value,
      ...(name === "checkIn" &&
      values.checkOut &&
      value >= values.checkOut
        ? { checkOut: "" }
        : {}),
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Modify Your Search
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Update your travel requirements.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="rounded-full p-2 text-slate-500 transition hover:bg-slate-100"
          >
            <XMarkIcon className="h-6 w-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <DestinationInput
            value={values.destination}
            onChange={(value) => onChange({ ...values, destination: value })}
          />

          <DateSelector
            checkIn={values.checkIn}
            checkOut={values.checkOut}
            onChange={handleDateChange}
          />

          <GuestSelector
            adults={values.adults}
            children={values.children}
            rooms={values.rooms}
            onChange={handleGuestChange}
          />

          <ServiceSelector
            value={values.service}
            onChange={(value) => onChange({ ...values, service: value })}
          />

          <button
            type="submit"
            className="w-full rounded-xl bg-sky-600 px-6 py-3.5 font-semibold text-white transition hover:bg-sky-700"
          >
            Search Properties
          </button>
        </form>
      </div>
    </div>
  );
}