import { CalendarDaysIcon } from "@heroicons/react/24/outline";

export default function DateSelector() {
  return (
    <div
      className="
        flex
        items-center
        gap-4

        border-b
        border-gray-200

        bg-white

        px-5
        py-5

        transition
        duration-200
        hover:bg-slate-50
        cursor-pointer

        lg:border-b-0
        lg:border-r
      "
    >
      <CalendarDaysIcon
        className="
          h-7
          w-7
          flex-shrink-0
          text-gray-500

          md:h-8
          md:w-8
        "
      />

      <div className="min-w-0">
        <p className="text-sm text-gray-500">Dates</p>

        <p
          className="
            mt-1
            text-lg
            font-semibold
            leading-tight
            text-slate-900
            whitespace-nowrap
          "
        >
          Check-in • Check-out
        </p>
      </div>
    </div>
  );
}
