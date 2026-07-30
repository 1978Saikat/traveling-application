import { FaArrowDownWideShort } from "react-icons/fa6";

export default function SortDropdown() {
  return (
    <section
      className="
        mb-8

        rounded-3xl
        border
        border-gray-200

        bg-white

        p-6

        shadow-sm
      "
    >
      <div
        className="
          flex
          flex-col
          gap-5

          lg:flex-col
          lg:items-start
          lg:justify-between

          xl:flex-row
          xl:items-center
        "
      >
        {/* Left */}

        <div>
          <h2
            className="
              text-2xl
              font-bold
              text-slate-900
            "
          >
            126 Properties Found
          </h2>

          <p className="mt-2 text-gray-500">
            Showing the best available stays for your search.
          </p>
        </div>

        {/* Right */}

        <div
          className="
            flex
            items-center
            gap-4

            lg:justify-between
            lg:w-full
            
            xl:w-auto
          "
        >
          <div
            className="
              flex
              items-center
              gap-3

              rounded-xl

              bg-slate-100

              px-4
              py-3
            "
          >
            <FaArrowDownWideShort className="text-sky-600" />

            <span className="font-medium">Sort By</span>
          </div>

          <select
            className="
              min-w-[240px]

              rounded-xl

              border
              border-gray-300

              bg-white

              px-5
              py-3

              font-medium

              outline-none

              transition

              focus:border-sky-500
            "
          >
            <option>Recommended</option>

            <option>Price: Low to High</option>

            <option>Price: High to Low</option>

            <option>Highest Rated</option>

            <option>Most Reviewed</option>

            <option>Newest First</option>

            <option>Best Discount</option>
          </select>
        </div>
      </div>
    </section>
  );
}
