import HotelCard from "./HotelCard";
import hotels from "@/data/hotels";

export default function HotelGrid() {
  // Later this will come from API / Filters
  const filteredHotels = hotels;

  if (!filteredHotels.length) {
    return (
      <div
        className="
          rounded-3xl
          border
          border-dashed
          border-gray-300
          bg-white
          px-8
          py-20
          text-center
          shadow-sm
        "
      >
        <div className="mx-auto max-w-md">
          <div className="text-6xl">🏨</div>

          <h2 className="mt-6 text-3xl font-bold text-slate-900">
            No Properties Found
          </h2>

          <p className="mt-4 text-gray-500 leading-7">
            We couldn't find any properties matching your selected filters. Try
            changing your destination, dates, budget, or amenities.
          </p>

          <button
            className="
              mt-8
              rounded-xl
              bg-sky-600
              px-8
              py-3
              font-semibold
              text-white
              transition
              hover:bg-sky-700
            "
          >
            Clear Filters
          </button>
        </div>
      </div>
    );
  }

  return (
    <section>
      {/* Result Count */}

      <div
        className="
          mb-6
          flex
          items-center
          justify-between
        "
      >
        <p className="text-gray-500">
          Showing{" "}
          <span className="font-semibold text-slate-900">
            {filteredHotels.length}
          </span>{" "}
          properties
        </p>
      </div>

      {/* Hotels */}

      <div className="space-y-8">
        {filteredHotels.map((hotel) => (
          <HotelCard key={hotel.id} hotel={hotel} />
        ))}
      </div>
    </section>
  );
}
