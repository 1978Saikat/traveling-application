import { CalendarDaysIcon } from "@heroicons/react/24/outline";

export default function DateSelector({ checkIn, checkOut, onChange }) {
  const today = new Date().toISOString().split("T")[0];

  return (
    <div
      className="
        flex items-center gap-4
        border-b border-gray-200
        bg-white px-2 py-2
        transition duration-200 hover:bg-slate-50
        lg:border-b-0 lg:border-r
      "
    >
      <CalendarDaysIcon className="h-7 w-7 flex-shrink-0 text-gray-500 md:h-6 md:w-6" />

      <div className="min-w-0 flex-1">
        <p className="text-sm text-gray-500">Dates</p>

        <div className="mt-1 flex items-center gap-2">
          <input
            type="date"
            value={checkIn}
            min={today}
            onChange={(e) => onChange("checkIn", e.target.value)}
            aria-label="Check-in date"
            className="
              min-w-0 w-1/2 bg-transparent
              text-sm font-normal text-slate-500
              outline-none
            "
          />

          <span className="text-gray-400">•</span>

          <input
            type="date"
            value={checkOut}
            min={checkIn || today}
            onChange={(e) => onChange("checkOut", e.target.value)}
            aria-label="Check-out date"
            className="
              min-w-0 w-1/2 bg-transparent
              text-sm font-normal text-slate-500
              outline-none
            "
          />
        </div>
      </div>
    </div>
  );
}
