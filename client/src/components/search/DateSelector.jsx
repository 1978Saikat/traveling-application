import { CalendarDaysIcon } from "@heroicons/react/24/outline";

export default function DateSelector() {
  return (
    <div
      className="
        flex
        items-center
        gap-4
        border-r
        border-gray-200
        bg-white
        px-6
        py-4
        hover:bg-slate-50
        transition
        duration-200
        cursor-pointer
      "
    >
      <CalendarDaysIcon className="h-8 w-8 text-gray-500" />

      <div>
        <p className="text-sm text-gray-500">Dates</p>

        <p
          className="mt-1
            text-1xl
            font-semibold
            whitespace-nowrap"
        >
          Check-in • Check-out
        </p>
      </div>
    </div>
  );
}
