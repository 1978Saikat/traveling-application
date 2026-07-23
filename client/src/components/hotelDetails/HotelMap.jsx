import {
  FaLocationDot,
  FaMapLocationDot,
  FaRoute,
  FaArrowUpRightFromSquare,
} from "react-icons/fa6";

export default function HotelMap({ map }) {
  if (!map) return null;

  const embedMap = `https://maps.google.com/maps?q=${map.latitude},${map.longitude}&z=15&output=embed`;

  return (
    <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm md:p-8">
      {/* Heading */}

      <div className="mb-10">
        <h2 className="text-3xl font-bold text-slate-900">Location</h2>

        <p className="mt-2 text-gray-500">
          Find the hotel easily and explore nearby attractions.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-row-[1fr_420px]">
        {/* Google Map */}

        <div className="overflow-hidden rounded-3xl border border-gray-200">
          <iframe
            title={map.hotelName}
            src={embedMap}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
            className="h-[250px] w-full md:h-[250px]"
          />
        </div>

        {/* Right Panel */}

        <div className="space-y-6">
          {/* Address */}

          <div className="rounded-3xl bg-slate-50 p-6">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-100 text-sky-600">
                <FaLocationDot />
              </div>

              <div>
                <h3 className="text-xl font-bold text-slate-900">
                  {map.hotelName}
                </h3>

                <p className="mt-3 leading-7 text-gray-600">{map.address}</p>
              </div>
            </div>

            <a
              href={map.googleMapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="
                mt-6
                inline-flex
                items-center
                gap-2

                rounded-xl

                bg-sky-600

                px-5
                py-3

                font-semibold
                text-white

                transition

                hover:bg-sky-700
              "
            >
              <FaArrowUpRightFromSquare />
              Open in Google Maps
            </a>
          </div>

          {/* Nearby */}

          <div className="rounded-3xl border border-gray-200 p-6">
            <div className="mb-6 flex items-center gap-3">
              <FaMapLocationDot className="text-xl text-sky-600" />

              <h3 className="text-xl font-bold text-slate-900">
                Nearby Landmarks
              </h3>
            </div>

            <div className="space-y-4 grid gap-2 grid-cols-1 md:grid-cols-2">
              {map.nearby.map((item) => (
                <div
                  key={item.title}
                  className="
                    flex
                    items-center
                    sm:items-start
                    justify-between

                    lx:flex-nowrap
                    lg:flex-wrap
                    flex-nowrap
                     
                    rounded-2xl

                    bg-slate-50

                    p-4
                    m-0

                    transition

                    hover:bg-sky-50
                  "
                >
                  <div>
                    <h4 className="font-semibold text-slate-900 sm:text-[12px] lg:text-[13px]">
                      {item.title}
                    </h4>

                    <p className="mt-1 text-sm text-gray-500">
                      {item.distance}
                    </p>
                  </div>

                  <div className="flex flex-[0_0_50%] sm:flex-[0_0_auto] items-center gap-2 rounded-full bg-white px-3 py-2 text-sm font-medium text-sky-700 shadow-sm">
                    <FaRoute />

                    {item.time}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
