import { MapPinIcon } from "@heroicons/react/24/outline";

export default function DestinationInput({ value, onChange }) {
  return (
    <div
      className="
        flex items-center gap-4
        bg-white px-2 py-2
        border-b border-gray-200
        transition duration-200 hover:bg-slate-50
        rounded-t-2xl cursor-text
        lg:rounded-none lg:rounded-l-2xl
        lg:border-b-0 lg:border-r
      "
    >
      <MapPinIcon className="h-7 w-7 flex-shrink-0 text-gray-500 md:h-6 md:w-6" />

      <div className="min-w-0 flex-1">
        <p className="text-sm text-gray-500">Destination</p>

        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Where are you going?"
          className="
            mt-1 w-full bg-transparent
            text-base font-semibold text-slate-900
            outline-none placeholder:text-gray-400 md:text-sm
          "
        />
      </div>
    </div>
  );
}
