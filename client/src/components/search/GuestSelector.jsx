import { UserGroupIcon } from "@heroicons/react/24/outline";

export default function GuestSelector() {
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
      <UserGroupIcon className="h-8 w-8 text-gray-500" />

      <div>
        <p className="text-sm text-gray-500">Guests</p>

        <p
          className="mt-1
            text-1xl
            font-semibold
            whitespace-nowrap"
        >
          2 Adults • 1 Room
        </p>
      </div>
    </div>
  );
}
