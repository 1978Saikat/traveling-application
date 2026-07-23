import {
  FaLocationDot,
  FaStar,
  FaHotel,
  FaBed,
  FaUsers,
  FaBath,
  FaRulerCombined,
  FaClock,
  FaCircleCheck,
} from "react-icons/fa6";

export default function HotelInfo({ hotel }) {
  if (!hotel) return null;

  return (
    <section className="rounded-3xl border border-gray-200 bg-white p-5 shadow-sm md:p-6 lg:p-8">
      {/* ---------- Top ---------- */}

      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-sky-100 px-3 py-1 text-sm font-semibold text-sky-700">
            {hotel.type}
          </span>

          <div className="flex text-yellow-400">
            {Array.from({ length: hotel.stars }).map((_, index) => (
              <FaStar key={index} />
            ))}
          </div>
        </div>

        <h1 className="text-3xl font-bold text-slate-900 lg:text-5xl">
          {hotel.name}
        </h1>

        <div className="flex items-center gap-2 text-gray-600">
          <FaLocationDot className="text-sky-600" />

          <span>{hotel.location}</span>
        </div>

        {/* Rating */}

        <div className="flex flex-wrap items-center gap-4">
          <div className="rounded-xl bg-green-600 px-4 py-2 text-xl font-bold text-white">
            {hotel.rating}
          </div>

          <div>
            <p className="font-semibold text-slate-900">{hotel.reviewText}</p>

            <p className="text-sm text-gray-500">
              {hotel.totalReviews.toLocaleString()} verified reviews
            </p>
          </div>
        </div>

        <p className="leading-8 text-gray-600">{hotel.shortDescription}</p>
      </div>

      {/* ---------- Property Summary ---------- */}

      <div className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <InfoCard icon={<FaHotel />} title="Property Type" value={hotel.type} />

        <InfoCard icon={<FaBed />} title="Bedrooms" value={hotel.bedrooms} />

        <InfoCard icon={<FaUsers />} title="Guests" value={hotel.guests} />

        <InfoCard icon={<FaBath />} title="Bathrooms" value={hotel.bathrooms} />
      </div>

      {/* ---------- Bottom Cards ---------- */}

      <div className="mt-5 grid gap-4 md:grid-cols-3">
        <SmallCard
          icon={<FaRulerCombined />}
          title="Room Size"
          value={hotel.roomSize}
        />

        <SmallCard
          icon={<FaClock />}
          title="Check-in / Check-out"
          value={`${hotel.checkIn} • ${hotel.checkOut}`}
        />

        <SmallCard
          icon={<FaCircleCheck />}
          title="Availability"
          value="Rooms Available"
          green
        />
      </div>
    </section>
  );
}

/* ========================================================= */

function InfoCard({ icon, title, value }) {
  return (
    <div
      className="
        rounded-2xl
        border
        border-gray-200
        bg-slate-50
        px-4
        py-2
        transition
        hover:border-sky-200
        hover:bg-white

        flex
        flex-wrap
        items-center
        gap-x-4
      "
    >
      <div className="mb-1 flex h-6 w-6 items-center justify-center rounded-xl bg-sky-100 text-sky-600">
        {icon}
      </div>

      <p className="text-sm text-gray-500">{title}</p>

      <h3 className="text-lg font-semibold text-slate-900 flex-[1_0_100%]">
        {value}
      </h3>
    </div>
  );
}

/* ========================================================= */

function SmallCard({ icon, title, value, green }) {
  return (
    <div
      className="
        flex
        items-center
        gap-3

        rounded-2xl
        border
        border-gray-200

        bg-white

        p-4
      "
    >
      <div
        className={`
          flex
          h-10
          w-10
          items-center
          justify-center
          rounded-full
          ${green ? "bg-green-100 text-green-600" : "bg-sky-100 text-sky-600"}
        `}
      >
        {icon}
      </div>

      <div>
        <p className="text-sm text-gray-500">{title}</p>

        <p
          className={`font-semibold ${
            green ? "text-green-700" : "text-slate-900"
          }`}
        >
          {value}
        </p>
      </div>
    </div>
  );
}
