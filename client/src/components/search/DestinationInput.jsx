import { MapPinIcon } from "@heroicons/react/24/outline";

export default function DestinationInput() {
  return (
    <div
      className="
        flex
        items-center
        gap-4
        rounded-l-2xl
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
      <MapPinIcon className="h-8 w-8 text-gray-500" />

      <div className="flex-1">
        <p className="text-sm text-gray-500">Destination</p>

        <input
          type="text"
          placeholder="Where are you going?"
          className="
            mt-1
            w-full
            bg-transparent
            text-lg
            font-semibold
            outline-none
            placeholder:text-gray-400
          "
        />
      </div>
    </div>
  );
}
