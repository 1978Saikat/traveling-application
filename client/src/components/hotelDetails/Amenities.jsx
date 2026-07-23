import {
  FaWifi,
  FaCar,
  FaUtensils,
  FaSpa,
  FaDumbbell,
  FaWaterLadder,
  FaMountain,
  FaBellConcierge,
  FaPlaneDeparture,
  FaUsers,
  FaMartiniGlass,
  FaHeadset,
  FaShirt,
  FaBriefcase,
  FaMugHot,
  FaSnowflake,
  FaCircleCheck,
} from "react-icons/fa6";

export default function Amenities({ amenities = [] }) {
  const amenityIcons = {
    "Free WiFi": <FaWifi />,
    "Free Parking": <FaCar />,
    Restaurant: <FaUtensils />,
    "Spa & Wellness": <FaSpa />,
    "Swimming Pool": <FaWaterLadder />,
    "Fitness Center": <FaDumbbell />,
    "Mountain View": <FaMountain />,
    "Room Service": <FaBellConcierge />,
    "Airport Shuttle": <FaPlaneDeparture />,
    "Family Rooms": <FaUsers />,
    Bar: <FaMartiniGlass />,
    "24 Hour Front Desk": <FaHeadset />,
    "Laundry Service": <FaShirt />,
    "Business Centre": <FaBriefcase />,
    "Breakfast Included": <FaMugHot />,
    "Air Conditioning": <FaSnowflake />,
  };

  return (
    <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm md:p-8">
      {/* Heading */}

      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-900">Amenities</h2>

        <p className="mt-2 text-gray-500">
          Everything you need for a comfortable and memorable stay.
        </p>
      </div>

      {/* Amenities Grid */}

      <div className="grid gap-4 grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 sm:grid-cols-3">
        {amenities.map((item) => (
          <div
            key={item}
            className="
              flex
              items-center
              gap-2

              rounded-2xl
              border
              border-gray-200

              bg-white

              px-4
              sm:px-1
              py-2

              transition
              duration-300

              hover:-translate-y-1
              hover:border-sky-300
              hover:shadow-md
            "
          >
            <div
              className="
                flex
                w-12
                items-center
                justify-center

                rounded-xl

                text-xl
                text-sky-600
              "
            >
              {amenityIcons[item] || <FaCircleCheck />}
            </div>

            <span className="font-medium text-slate-700">{item}</span>
          </div>
        ))}
      </div>

      {/* Bottom Note */}

      <div className="mt-10 rounded-2xl bg-sky-50 p-5">
        <p className="leading-7 text-gray-600">
          All amenities are included to provide a relaxing and enjoyable stay.
          Some premium services may require prior reservation or additional
          charges.
        </p>
      </div>
    </section>
  );
}
