import HotelCard from "./HotelCard";

export default function HotelGrid({ hotels = [] }) {
  // Empty State
  if (!hotels.length) {
    return (
      <section className="py-16">
        <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center sm:p-16">
          <h2 className="text-2xl font-bold text-slate-800">
            No Properties Found
          </h2>

          <p className="mt-4 text-slate-500">
            We couldn't find any properties matching your search. Try changing
            your destination, guest count or property type.
          </p>
        </div>
      </section>
    );
  }

  // Property Grid
  return (
    <section id="hotel-list" className="py-2">
      <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-2">
        {hotels.map((hotel) => (
          <HotelCard
            key={`${hotel.propertyCollection}-${hotel.id}`}
            hotel={hotel}
          />
        ))}
      </div>
    </section>
  );
}
