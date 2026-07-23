import {
  FaLocationDot,
  FaCalendarDays,
  FaUserGroup,
  FaHotel,
  FaXmark,
} from "react-icons/fa6";

export default function SearchHeader() {
  return (
    <section className="mb-8">
      {/* Search Summary Card */}

      <div
        className="
          rounded-3xl
          border
          border-gray-200
          bg-white
          p-6
          shadow-sm
        "
      >
        {/* Heading */}

        <div
          className="
            flex
            flex-col
            gap-5

            lg:flex-row
            lg:items-center
            lg:justify-between
          "
        >
          <div>
            <h1
              className="
                text-3xl
                font-bold
                text-slate-900
              "
            >
              Available Properties
            </h1>

            <p className="mt-2 text-gray-500">
              126 properties found for your trip
            </p>
          </div>

          <button
            className="
              rounded-xl
              bg-sky-600
              px-6
              py-3
              font-semibold
              text-white
              transition
              hover:bg-sky-700
            "
          >
            Modify Search
          </button>
        </div>

        {/* Search Information */}

        <div
          className="
            mt-8
            grid
            gap-4

            sm:grid-cols-2

            xl:grid-cols-4
          "
        >
          {/* Destination */}

          <div
            className="
              flex
              items-center
              gap-4

              rounded-2xl
              bg-slate-50

              p-5
            "
          >
            <FaLocationDot className="text-xl text-sky-600" />

            <div>
              <p className="text-sm text-gray-500">Destination</p>

              <p className="font-semibold">Darjeeling</p>
            </div>
          </div>

          {/* Dates */}

          <div
            className="
              flex
              items-center
              gap-4

              rounded-2xl
              bg-slate-50

              p-5
            "
          >
            <FaCalendarDays className="text-xl text-sky-600" />

            <div>
              <p className="text-sm text-gray-500">Stay</p>

              <p className="font-semibold">20 Jul - 23 Jul</p>
            </div>
          </div>

          {/* Guests */}

          <div
            className="
              flex
              items-center
              gap-4

              rounded-2xl
              bg-slate-50

              p-5
            "
          >
            <FaUserGroup className="text-xl text-sky-600" />

            <div>
              <p className="text-sm text-gray-500">Guests</p>

              <p className="font-semibold">2 Adults · 1 Room</p>
            </div>
          </div>

          {/* Property */}

          <div
            className="
              flex
              items-center
              gap-4

              rounded-2xl
              bg-slate-50

              p-5
            "
          >
            <FaHotel className="text-xl text-sky-600" />

            <div>
              <p className="text-sm text-gray-500">Property Type</p>

              <p className="font-semibold">Hotels & Resorts</p>
            </div>
          </div>
        </div>

        {/* Active Filters */}

        <div className="mt-8">
          <div className="flex flex-wrap gap-3">
            <span
              className="
                flex
                items-center
                gap-2

                rounded-full

                bg-sky-100

                px-4
                py-2

                text-sm
                font-medium

                text-sky-700
              "
            >
              ⭐ 4 Star & Above
              <FaXmark className="cursor-pointer" />
            </span>

            <span
              className="
                flex
                items-center
                gap-2

                rounded-full

                bg-green-100

                px-4
                py-2

                text-sm
                font-medium

                text-green-700
              "
            >
              Free Cancellation
              <FaXmark className="cursor-pointer" />
            </span>

            <span
              className="
                flex
                items-center
                gap-2

                rounded-full

                bg-orange-100

                px-4
                py-2

                text-sm
                font-medium

                text-orange-700
              "
            >
              Breakfast Included
              <FaXmark className="cursor-pointer" />
            </span>

            <button
              className="
                rounded-full
                border
                border-red-300

                px-4
                py-2

                text-sm
                font-medium
                text-red-600

                transition

                hover:bg-red-50
              "
            >
              Clear All
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
