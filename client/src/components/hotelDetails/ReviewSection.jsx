import { FaStar, FaCircleCheck, FaUser } from "react-icons/fa6";

/*
============================================================
ReviewSection.jsx

Purpose:
--------
Displays guest reviews for the selected hotel.

Data Source:
------------
The selected hotel object comes from:

    src/data/hotels.js

The component reads review-related information directly
from the hotel object.

Expected hotel structure:

hotel.rating.score
hotel.rating.reviews

hotel.reviewSummary[]

hotel.reviews[]

This keeps hotels.js as the single source of hotel data.
============================================================
*/

export default function ReviewSection({ hotel }) {
  /*
  ==========================================================
  SAFETY CHECK
  ----------------------------------------------------------
  If no hotel is provided, there is nothing to render.
  ==========================================================
  */

  if (!hotel) return null;

  /*
  ==========================================================
  RATING DATA
  ----------------------------------------------------------
  The rating object is now nested inside hotel.rating.
  ==========================================================
  */

  const ratingScore = hotel.rating?.score ?? 0;

  const totalReviews = hotel.rating?.reviews ?? 0;

  /*
  ==========================================================
  RATING LABEL
  ----------------------------------------------------------
  Generate the review label from the numerical rating.

  Example:

  9.0+  -> Exceptional
  8.0+  -> Excellent
  7.0+  -> Very Good
  6.0+  -> Good
  ==========================================================
  */

  const ratingLabel = getRatingLabel(ratingScore);

  /*
  ==========================================================
  REVIEW SUMMARY
  ----------------------------------------------------------
  Read category-based review ratings directly from
  the selected hotel.

  Example:

  [
    {
      title: "Cleanliness",
      rating: 9.4
    }
  ]
  ==========================================================
  */

  const reviewSummary = hotel.reviewSummary ?? [];

  /*
  ==========================================================
  INDIVIDUAL REVIEWS
  ----------------------------------------------------------
  Read individual guest reviews directly from the hotel.

  If reviews do not exist, use an empty array so the
  component does not crash.
  ==========================================================
  */

  const reviews = hotel.reviews ?? [];

  return (
    <section>
      {/* ==================================================
          SECTION HEADING
      ================================================== */}

      <div className="mb-10">
        <h2 className="text-3xl font-bold text-slate-900">Guest Reviews</h2>

        <p className="mt-2 text-gray-500">
          Verified reviews from guests who stayed at this property.
        </p>
      </div>

      {/* ==================================================
          OVERALL RATING
      ================================================== */}

      <div className="mb-10 rounded-3xl bg-sky-50 p-6">
        <div
          className="
            flex
            flex-col
            gap-6

            lg:flex-row
            lg:items-center
            lg:justify-between
          "
        >
          {/* ----------------------------------------------
              Overall Score
          ---------------------------------------------- */}

          <div
            className="
              flex
              flex-[0_0_40%]
              items-center
              gap-5
            "
          >
            {/* Rating Score */}

            <div
              className="
                flex
                h-24
                w-24
                shrink-0
                items-center
                justify-center

                rounded-2xl

                bg-green-600

                text-4xl
                font-bold
                text-white
              "
            >
              {ratingScore}
            </div>

            {/* Rating Information */}

            <div>
              <h3 className="text-2xl font-bold text-slate-900">
                {ratingLabel}
              </h3>

              <p className="mt-1 text-gray-600">
                Based on {totalReviews.toLocaleString("en-IN")} verified reviews
              </p>
            </div>
          </div>

          {/* ----------------------------------------------
              Category Rating Summary
          ---------------------------------------------- */}

          {reviewSummary.length > 0 && (
            <div
              className="
                grid
                flex-[0_0_60%]
                gap-4

                sm:grid-cols-2
              "
            >
              {reviewSummary.map((item) => (
                <div
                  key={item.title}
                  className="
                    flex
                    items-center
                    justify-between

                    rounded-xl

                    bg-white

                    px-5
                    py-3

                    shadow-sm
                  "
                >
                  <span className="font-medium text-slate-700">
                    {item.title}
                  </span>

                  <span className="font-bold text-green-600">
                    {item.rating}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ==================================================
          INDIVIDUAL GUEST REVIEWS
      ================================================== */}

      {reviews.length > 0 ? (
        <div className="space-y-8">
          {reviews.map((review) => (
            <article
              key={review.id}
              className="
                rounded-2xl
                border
                border-gray-200
                p-6

                transition

                hover:shadow-md
              "
            >
              {/* ------------------------------------------
                  REVIEW HEADER
              ------------------------------------------ */}

              <div
                className="
                  flex
                  flex-col
                  gap-5

                  md:flex-row
                  md:items-center
                  md:justify-between
                "
              >
                {/* Guest Information */}

                <div className="flex items-center gap-4">
                  {/* Guest Avatar */}

                  <div
                    className="
                      flex
                      h-14
                      w-14
                      shrink-0
                      items-center
                      justify-center

                      rounded-full

                      bg-sky-100

                      text-xl
                      text-sky-600
                    "
                  >
                    <FaUser />
                  </div>

                  {/* Guest Name + Stay */}

                  <div>
                    <h3 className="text-lg font-bold text-slate-900">
                      {review.name}
                    </h3>

                    <p className="text-sm text-gray-500">
                      {review.country}
                      {review.stay && ` • ${review.stay}`}
                    </p>
                  </div>
                </div>

                {/* Review Score + Date */}

                <div className="flex items-center gap-3">
                  <div
                    className="
                      rounded-xl
                      bg-green-600

                      px-4
                      py-2

                      font-bold
                      text-white
                    "
                  >
                    {review.rating}
                  </div>

                  {review.date && (
                    <span className="text-sm text-gray-500">{review.date}</span>
                  )}
                </div>
              </div>

              {/* ------------------------------------------
                  REVIEW STARS
              ------------------------------------------ */}

              <div className="mt-6 flex gap-1">
                {Array.from({ length: 5 }).map((_, index) => (
                  <FaStar key={index} className="text-yellow-400" />
                ))}
              </div>

              {/* ------------------------------------------
                  REVIEW TITLE
              ------------------------------------------ */}

              {review.title && (
                <h4 className="mt-5 text-xl font-semibold text-slate-900">
                  {review.title}
                </h4>
              )}

              {/* ------------------------------------------
                  REVIEW CONTENT
              ------------------------------------------ */}

              {review.review && (
                <p className="mt-4 leading-8 text-gray-600">{review.review}</p>
              )}

              {/* ------------------------------------------
                  RECOMMENDATION
              ------------------------------------------ */}

              {review.recommends && (
                <div
                  className="
                    mt-6
                    inline-flex
                    items-center
                    gap-3

                    rounded-full

                    bg-green-50

                    px-4
                    py-2

                    text-green-700
                  "
                >
                  <FaCircleCheck />

                  <span>Recommended by this guest</span>
                </div>
              )}
            </article>
          ))}
        </div>
      ) : (
        /* ==================================================
           NO REVIEWS
        ================================================== */

        <div
          className="
            rounded-2xl
            border
            border-gray-200
            bg-gray-50

            p-8

            text-center
            text-gray-500
          "
        >
          No guest reviews are available for this property yet.
        </div>
      )}
    </section>
  );
}

/*
============================================================
RATING LABEL HELPER
============================================================

Converts the numerical rating into a readable label.
============================================================
*/

function getRatingLabel(score) {
  if (score >= 9) return "Exceptional";

  if (score >= 8) return "Excellent";

  if (score >= 7) return "Very Good";

  if (score >= 6) return "Good";

  return "Rated";
}
