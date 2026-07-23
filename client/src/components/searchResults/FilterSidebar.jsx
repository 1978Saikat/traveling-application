import {
  FaHotel,
  FaStar,
  FaWifi,
  FaCar,
  FaUtensils,
  FaSpa,
  FaDumbbell,
  FaPersonSwimming,
  FaCircleCheck,
  FaSliders,
} from "react-icons/fa6";

export default function FilterSidebar() {
  return (
    <aside
      className="
        sticky
        top-24
        rounded-3xl
        border
        border-gray-200
        bg-white
        shadow-sm
        overflow-hidden
      "
    >
      {/* Header */}

      <div className="border-b border-gray-200 bg-sky-50 px-6 py-5">
        <div className="flex items-center gap-3">
          <FaSliders className="text-xl text-sky-600" />

          <div>
            <h2 className="text-xl font-bold text-slate-900">Filters</h2>

            <p className="text-sm text-gray-500">Narrow down your search</p>
          </div>
        </div>
      </div>

      <div className="space-y-8 p-6">
        {/* Price */}

        <section>
          <h3 className="mb-4 text-lg font-semibold">Price Per Night</h3>

          <input
            type="range"
            min="1000"
            max="15000"
            defaultValue="6000"
            className="w-full accent-sky-600"
          />

          <div className="mt-3 flex justify-between text-sm text-gray-500">
            <span>₹1,000</span>
            <span>₹15,000+</span>
          </div>
        </section>

        {/* Guest Rating */}

        <section>
          <div className="mb-4 flex items-center gap-2">
            <FaStar className="text-yellow-500" />

            <h3 className="text-lg font-semibold">Guest Rating</h3>
          </div>

          <div className="space-y-3">
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" />
              <span>5 Star</span>
            </label>

            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" />
              <span>4 Star & Above</span>
            </label>

            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" />
              <span>3 Star & Above</span>
            </label>
          </div>
        </section>

        {/* Property Type */}

        <section>
          <div className="mb-4 flex items-center gap-2">
            <FaHotel className="text-sky-600" />

            <h3 className="text-lg font-semibold">Property Type</h3>
          </div>

          <div className="space-y-3">
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" />
              Hotel
            </label>

            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" />
              Resort
            </label>

            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" />
              Homestay
            </label>

            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" />
              Villa
            </label>
          </div>
        </section>

        {/* Amenities */}

        <section>
          <h3 className="mb-5 text-lg font-semibold">Amenities</h3>

          <div className="grid grid-cols-2 gap-3">
            <label className="flex items-center gap-2 rounded-xl bg-slate-50 p-3 cursor-pointer">
              <FaWifi className="text-sky-600" />
              WiFi
            </label>

            <label className="flex items-center gap-2 rounded-xl bg-slate-50 p-3 cursor-pointer">
              <FaCar className="text-sky-600" />
              Parking
            </label>

            <label className="flex items-center gap-2 rounded-xl bg-slate-50 p-3 cursor-pointer">
              <FaUtensils className="text-sky-600" />
              Restaurant
            </label>

            <label className="flex items-center gap-2 rounded-xl bg-slate-50 p-3 cursor-pointer">
              <FaSpa className="text-sky-600" />
              Spa
            </label>

            <label className="flex items-center gap-2 rounded-xl bg-slate-50 p-3 cursor-pointer">
              <FaDumbbell className="text-sky-600" />
              Gym
            </label>

            <label className="flex items-center gap-2 rounded-xl bg-slate-50 p-3 cursor-pointer">
              <FaPersonSwimming className="text-sky-600" />
              Pool
            </label>
          </div>
        </section>

        {/* Booking Options */}

        <section>
          <h3 className="mb-5 text-lg font-semibold">Booking Options</h3>

          <div className="space-y-4">
            <label className="flex items-center gap-3 cursor-pointer">
              <FaCircleCheck className="text-green-600" />
              <input type="checkbox" />
              Free Cancellation
            </label>

            <label className="flex items-center gap-3 cursor-pointer">
              <FaCircleCheck className="text-green-600" />
              <input type="checkbox" />
              Breakfast Included
            </label>

            <label className="flex items-center gap-3 cursor-pointer">
              <FaCircleCheck className="text-green-600" />
              <input type="checkbox" />
              Pay at Property
            </label>
          </div>
        </section>
      </div>

      {/* Footer */}

      <div className="border-t border-gray-200 bg-white p-6">
        <button
          className="
            w-full
            rounded-xl
            bg-sky-600
            py-3
            font-semibold
            text-white
            transition
            hover:bg-sky-700
          "
        >
          Apply Filters
        </button>

        <button
          className="
            mt-3
            w-full
            rounded-xl
            border
            border-gray-300
            py-3
            font-semibold
            text-gray-700
            transition
            hover:bg-gray-100
          "
        >
          Clear All
        </button>
      </div>
    </aside>
  );
}
