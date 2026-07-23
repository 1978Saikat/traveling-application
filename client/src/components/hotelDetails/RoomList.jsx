import RoomCard from "./RoomCard";

export default function RoomList({ rooms = [] }) {
  return (
    <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm md:p-8">
      {/* Heading */}

      <div className="mb-10">
        <h2 className="text-3xl font-bold text-slate-900">Choose Your Room</h2>

        <p className="mt-2 text-gray-500">
          Select the room that best suits your travel style and budget.
        </p>
      </div>

      {/* Empty State */}

      {rooms.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-300 py-16 text-center">
          <h3 className="text-xl font-semibold text-slate-700">
            No Rooms Available
          </h3>

          <p className="mt-2 text-gray-500">Please check back later.</p>
        </div>
      ) : (
        <div className="space-y-8">
          {rooms.map((room) => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>
      )}
    </section>
  );
}
