import { UserGroupIcon } from "@heroicons/react/24/outline";

export default function GuestSelector() {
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
      <UserGroupIcon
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
        <p className="text-sm text-gray-500">Guests</p>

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
          2 Adults • 1 Room
        </p>
      </div>
    </div>
  );
}
