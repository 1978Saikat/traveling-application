import { FaCircleCheck, FaHotel } from "react-icons/fa6";

export default function AboutHotel({ about }) {
  if (!about) return null;

  return (
    <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm md:p-8">
      {/* Heading */}

      <div className="mb-8 flex gap-4">
        <div
          className="
            flex
            h-14
            w-14
            items-center
            justify-center

            rounded-2xl

            bg-sky-100

            text-2xl
            text-sky-600
          "
        >
          <FaHotel />
        </div>

        <div>
          <h2 className="text-3xl font-bold text-slate-900">{about.title}</h2>

          <p className="mt-1 text-gray-500">
            Learn more about the property and what makes it special.
          </p>
        </div>
      </div>

      {/* Description */}

      <div className="space-y-6">
        <p className="leading-8 text-gray-600">{about.description1}</p>

        <p className="leading-8 text-gray-600">{about.description2}</p>
      </div>

      {/* Highlights */}

      <div className="mt-10">
        <h3 className="mb-6 text-2xl font-bold text-slate-900">
          Property Highlights
        </h3>

        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
          {about.highlights.map((highlight) => (
            <div
              key={highlight}
              className="
                flex
                items-center
                gap-3

                rounded-2xl
                border
                border-gray-200

                bg-white

                py-2
                px-4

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
                  h-10
                  w-10
                  items-center
                  justify-center

                  flex-[0_0_15%]
                  xl:flex-[0_0_20%]

                  rounded-full

                  bg-green-100

                  text-green-600
                "
              >
                <FaCircleCheck />
              </div>

              <span className="font-medium text-slate-700">{highlight}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Note */}

      <div className="mt-10 rounded-2xl bg-sky-50 p-5">
        <p className="leading-7 text-gray-600">
          Whether you're travelling for business, a family holiday, or a
          romantic getaway, this property offers premium comfort, excellent
          hospitality, and convenient access to Darjeeling's most popular
          attractions.
        </p>
      </div>
    </section>
  );
}
