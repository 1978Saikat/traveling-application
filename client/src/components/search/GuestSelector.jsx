import { UserGroupIcon } from "@heroicons/react/24/outline";

export default function GuestSelector({ adults, children, rooms, onChange }) {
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
      <UserGroupIcon className="h-7 w-7 flex-shrink-0 text-gray-500 md:h-6 md:w-8" />

      <div className="min-w-0 flex-1">
        <p className="text-sm text-gray-500">Guests</p>

        <div className="mt-1 flex items-center gap-2">
          <label className="sr-only" htmlFor="search-adults">
            Adults
          </label>
          <input
            id="search-adults"
            type="number"
            min="1"
            max="20"
            value={adults}
            onChange={(e) => onChange("adults", e.target.value)}
            className="w-12 rounded border border-slate-200 px-1 py-1 text-sm"
          />

          <span className="text-xs text-slate-500">Adults</span>

          <label className="sr-only" htmlFor="search-children">
            Children
          </label>
          <input
            id="search-children"
            type="number"
            min="0"
            max="20"
            value={children}
            onChange={(e) => onChange("children", e.target.value)}
            className="w-12 rounded border border-slate-200 px-1 py-1 text-sm"
          />

          <span className="text-xs text-slate-500">Children</span>

          <label className="sr-only" htmlFor="search-rooms">
            Rooms
          </label>
          <input
            id="search-rooms"
            type="number"
            min="1"
            max="10"
            value={rooms}
            onChange={(e) => onChange("rooms", e.target.value)}
            className="w-12 rounded border border-slate-200 px-1 py-1 text-sm"
          />

          <span className="text-xs text-slate-500">Rooms</span>
        </div>
      </div>
    </div>
  );
}
