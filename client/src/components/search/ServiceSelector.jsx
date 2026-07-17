import { BuildingOffice2Icon } from "@heroicons/react/24/outline";

export default function ServiceSelector() {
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
      <BuildingOffice2Icon className="h-8 w-8 text-gray-500" />

      <div>
        <p className="text-sm text-gray-500">Service</p>

        <p className="text-lg font-semibold text-1xl">All Services</p>
      </div>
    </div>
  );
}
