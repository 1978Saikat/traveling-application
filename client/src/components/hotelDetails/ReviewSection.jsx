import { FaStar, FaCircleCheck, FaUser } from "react-icons/fa6";

export default function ReviewSection({ hotel, summary = [], reviews = [] }) {
  if (!hotel) return null;

  return (
    <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm md:p-8">
      {/* Heading */}

      <div className="mb-10">
        <h2 className="text-3xl font-bold text-slate-900">Guest Reviews</h2>

        <p className="mt-2 text-gray-500">
          Verified reviews from guests who stayed at this property.
        </p>
      </div>

      {/* Overall Rating */}

      <div className="mb-10 rounded-3xl bg-sky-50 p-6">
        <div className="flex flex-col gap-2 xl:flex-row lg:items-center lg:justify-between ">
          <div className="flex items-center gap-5 flex-[0_0_40%]">
            <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-green-600 text-4xl font-bold text-white">
              {hotel.rating}
            </div>

            <div>
              <h3 className="text-2xl font-bold text-slate-900">
                {hotel.reviewText}
              </h3>

              <p className="mt-1 text-gray-600">
                Based on {hotel.totalReviews.toLocaleString()} verified reviews
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 flex-[0_0_60%]">
            {summary.map((item) => (
              <div
                key={item.title}
                className="flex items-center justify-between rounded-xl bg-white px-5 py-1 shadow-sm"
              >
                <span className="font-medium text-slate-700">{item.title}</span>

                <span className="font-bold text-green-600">{item.rating}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Individual Reviews */}

      <div className="space-y-8">
        {reviews.map((review) => (
          <div
            key={review.id}
            className="rounded-2xl border border-gray-200 p-6 transition hover:shadow-md"
          >
            {/* Top */}

            <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-sky-100 text-xl text-sky-600">
                  <FaUser />
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    {review.name}
                  </h3>

                  <p className="text-sm text-gray-500">
                    {review.country} • {review.stay}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-green-600 px-4 py-2 font-bold text-white">
                  {review.rating}
                </div>

                <span className="text-sm text-gray-500">{review.date}</span>
              </div>
            </div>

            {/* Stars */}

            <div className="mt-6 flex gap-1">
              {Array.from({ length: 5 }).map((_, index) => (
                <FaStar key={index} className="text-yellow-400" />
              ))}
            </div>

            {/* Title */}

            <h4 className="mt-5 text-xl font-semibold text-slate-900">
              {review.title}
            </h4>

            {/* Review */}

            <p className="mt-4 leading-8 text-gray-600">{review.review}</p>

            {/* Recommendation */}

            {review.recommends && (
              <div className="mt-6 inline-flex items-center gap-3 rounded-full bg-green-50 px-4 py-2 text-green-700">
                <FaCircleCheck />
                Recommended by this guest
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
