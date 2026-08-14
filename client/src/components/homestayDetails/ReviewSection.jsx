import { FaStar, FaUser, FaThumbsUp, FaRegStar } from "react-icons/fa6";

/* ==========================================================
   REVIEW SECTION

   Expected usage:

   <ReviewSection
     homestay={homestay}
     summary={homestay.reviewSummary || []}
     reviews={homestay.reviews || []}
   />

   The component only displays review data.

   It does not fetch reviews or communicate with the
   backend. This keeps it ready for future MongoDB/API
   integration.
========================================================== */

export default function ReviewSection({
  homestay,
  summary = [],
  reviews = [],
}) {
  const safeSummary = Array.isArray(summary) ? summary : [];
  const safeReviews = Array.isArray(reviews) ? reviews : [];

  /*
   * Current homestay rating is stored in:
   *
   * homestay.rating.score
   *
   * Review count is stored in:
   *
   * homestay.rating.reviews
   */

  const rating = Number(homestay?.rating?.score) || 0;

  const reviewCount =
    Number(homestay?.rating?.reviews) || safeReviews.length || 0;

  /*
   * Do not display an empty review section when the
   * property has no review information at all.
   *
   * However, if reviewSummary exists, we still display
   * the section even when individual reviews are empty.
   */

  if (rating === 0 && safeSummary.length === 0 && safeReviews.length === 0) {
    return null;
  }

  return (
    <section
      className="
        rounded-3xl
        border
        border-slate-200
        bg-white
        p-6
        shadow-sm
        sm:p-8
      "
    >
      {/* ==================================================
          SECTION HEADER
      ================================================== */}

      <div>
        <p
          className="
            text-sm
            font-semibold
            uppercase
            tracking-wider
            text-emerald-600
          "
        >
          Guest feedback
        </p>

        <h2
          className="
            mt-2
            text-2xl
            font-bold
            text-slate-900
            sm:text-3xl
          "
        >
          Guest Reviews
        </h2>
      </div>

      {/* ==================================================
          RATING OVERVIEW
      ================================================== */}

      <div
        className="
          mt-8
          grid
          gap-6
          lg:grid-cols-[220px_minmax(0,1fr)]
        "
      >
        {/* ----------------------------------------------
            OVERALL RATING
        ---------------------------------------------- */}

        <div
          className="
            flex
            flex-col
            items-center
            justify-center
            rounded-2xl
            bg-emerald-50
            p-6
            text-center
          "
        >
          <div
            className="
              text-5xl
              font-bold
              text-emerald-700
            "
          >
            {rating > 0 ? rating.toFixed(1) : "N/A"}
          </div>

          <div className="mt-3 flex items-center gap-1">
            {Array.from({ length: 5 }).map((_, index) => (
              <FaStar
                key={index}
                className={
                  index < Math.round(rating / 2)
                    ? "text-yellow-400"
                    : "text-slate-300"
                }
              />
            ))}
          </div>

          <p
            className="
              mt-3
              text-sm
              font-medium
              text-slate-600
            "
          >
            {reviewCount > 0
              ? `${reviewCount.toLocaleString()} reviews`
              : "No reviews yet"}
          </p>
        </div>

        {/* ----------------------------------------------
            CATEGORY RATINGS
        ---------------------------------------------- */}

        <div className="space-y-4">
          {safeSummary.length > 0 ? (
            safeSummary.map((item, index) => (
              <RatingSummary
                key={`${item.title || "rating"}-${index}`}
                title={item.title}
                rating={item.rating}
              />
            ))
          ) : (
            <div
              className="
                flex
                h-full
                items-center
                rounded-2xl
                bg-slate-50
                px-6
                py-5
                text-sm
                text-slate-600
              "
            >
              Detailed category ratings are not available.
            </div>
          )}
        </div>
      </div>

      {/* ==================================================
          INDIVIDUAL REVIEWS
      ================================================== */}

      <div className="mt-10">
        <div
          className="
            flex
            flex-col
            gap-2
            sm:flex-row
            sm:items-center
            sm:justify-between
          "
        >
          <h3
            className="
              text-xl
              font-bold
              text-slate-900
            "
          >
            What Guests Say
          </h3>

          {safeReviews.length > 0 && (
            <span
              className="
                text-sm
                text-slate-500
              "
            >
              Showing {safeReviews.length} guest{" "}
              {safeReviews.length === 1 ? "review" : "reviews"}
            </span>
          )}
        </div>

        {safeReviews.length > 0 ? (
          <div className="mt-6 space-y-6">
            {safeReviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        ) : (
          <EmptyReviews />
        )}
      </div>
    </section>
  );
}

/* ==========================================================
   RATING SUMMARY
========================================================== */

function RatingSummary({ title, rating }) {
  const value = Number(rating) || 0;

  /*
   * Your current data uses a 10-point rating system.
   *
   * Convert it to a percentage for the progress bar.
   */

  const percentage = Math.min(100, Math.max(0, (value / 10) * 100));

  return (
    <div>
      <div
        className="
          mb-2
          flex
          items-center
          justify-between
          gap-4
        "
      >
        <span
          className="
            text-sm
            font-medium
            text-slate-700
          "
        >
          {title}
        </span>

        <span
          className="
            text-sm
            font-bold
            text-slate-900
          "
        >
          {value > 0 ? value.toFixed(1) : "N/A"}
        </span>
      </div>

      <div
        className="
          h-2
          overflow-hidden
          rounded-full
          bg-slate-100
        "
      >
        <div
          className="
            h-full
            rounded-full
            bg-emerald-500
            transition-all
            duration-500
          "
          style={{
            width: `${percentage}%`,
          }}
        />
      </div>
    </div>
  );
}

/* ==========================================================
   REVIEW CARD
========================================================== */

function ReviewCard({ review }) {
  const rating = Number(review?.rating) || 0;

  return (
    <article
      className="
        rounded-2xl
        border
        border-slate-200
        p-5
        sm:p-6
      "
    >
      {/* ----------------------------------------------
          REVIEW HEADER
      ---------------------------------------------- */}

      <div
        className="
          flex
          flex-col
          gap-4
          sm:flex-row
          sm:items-start
          sm:justify-between
        "
      >
        {/* Guest */}

        <div className="flex items-center gap-4">
          <div
            className="
              flex
              h-11
              w-11
              shrink-0
              items-center
              justify-center
              rounded-full
              bg-slate-100
              text-slate-500
            "
          >
            <FaUser />
          </div>

          <div>
            <p
              className="
                font-semibold
                text-slate-900
              "
            >
              {review.name || "Guest"}
            </p>

            <div
              className="
                mt-1
                flex
                flex-wrap
                items-center
                gap-2
                text-xs
                text-slate-500
              "
            >
              {review.country && <span>{review.country}</span>}

              {review.stay && (
                <>
                  <span>•</span>
                  <span>{review.stay}</span>
                </>
              )}

              {review.date && (
                <>
                  <span>•</span>
                  <span>{review.date}</span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Rating */}

        <div
          className="
            flex
            items-center
            gap-2
          "
        >
          <div
            className="
              flex
              items-center
              gap-1
              text-yellow-400
            "
            aria-label={`Rated ${rating} out of 10`}
          >
            {Array.from({ length: 5 }).map((_, index) =>
              index < Math.round(rating / 2) ? (
                <FaStar key={index} />
              ) : (
                <FaRegStar key={index} />
              ),
            )}
          </div>

          <span
            className="
              rounded-lg
              bg-emerald-50
              px-2
              py-1
              text-sm
              font-bold
              text-emerald-700
            "
          >
            {rating > 0 ? rating.toFixed(1) : "N/A"}
          </span>
        </div>
      </div>

      {/* ----------------------------------------------
          REVIEW TITLE
      ---------------------------------------------- */}

      {review.title && (
        <h4
          className="
            mt-5
            text-lg
            font-bold
            text-slate-900
          "
        >
          {review.title}
        </h4>
      )}

      {/* ----------------------------------------------
          REVIEW TEXT
      ---------------------------------------------- */}

      {review.review && (
        <p
          className="
            mt-3
            text-sm
            leading-7
            text-slate-600
            sm:text-base
          "
        >
          {review.review}
        </p>
      )}

      {/* ----------------------------------------------
          RECOMMENDATION
      ---------------------------------------------- */}

      {review.recommends && (
        <div
          className="
            mt-5
            inline-flex
            items-center
            gap-2
            rounded-full
            bg-emerald-50
            px-3
            py-2
            text-sm
            font-medium
            text-emerald-700
          "
        >
          <FaThumbsUp />
          Recommends this stay
        </div>
      )}
    </article>
  );
}

/* ==========================================================
   EMPTY REVIEWS
========================================================== */

function EmptyReviews() {
  return (
    <div
      className="
        mt-6
        rounded-2xl
        border
        border-dashed
        border-slate-300
        bg-slate-50
        px-6
        py-10
        text-center
      "
    >
      <div
        className="
          mx-auto
          flex
          h-12
          w-12
          items-center
          justify-center
          rounded-full
          bg-white
          text-slate-400
          shadow-sm
        "
      >
        <FaRegStar />
      </div>

      <h4
        className="
          mt-4
          font-semibold
          text-slate-900
        "
      >
        No guest reviews yet
      </h4>

      <p
        className="
          mx-auto
          mt-2
          max-w-md
          text-sm
          leading-6
          text-slate-500
        "
      >
        Guest reviews will appear here once visitors complete their stays.
      </p>
    </div>
  );
}
