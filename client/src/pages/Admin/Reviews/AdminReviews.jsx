import { useMemo, useState } from "react";
import {
  FaCheck,
  FaClock,
  FaEye,
  FaFilter,
  FaSearch,
  FaStar,
  FaTimes,
  FaTrash,
  FaUserCircle,
} from "react-icons/fa";

const initialReviews = [
  {
    id: 1,
    reviewer: "Rahul Sharma",
    property: "The Himalayan Retreat",
    rating: 5,
    review:
      "Amazing stay with beautiful mountain views. The room was clean and comfortable.",
    date: "2026-09-28",
    status: "Approved",
  },
  {
    id: 2,
    reviewer: "Priya Das",
    property: "Blue Ocean Resort",
    rating: 4,
    review:
      "Great location and excellent service. The ocean view from the room was beautiful.",
    date: "2026-09-25",
    status: "Approved",
  },
  {
    id: 3,
    reviewer: "Amit Verma",
    property: "Green Valley Homestay",
    rating: 5,
    review:
      "A peaceful place to stay. The host was very friendly and helpful throughout our trip.",
    date: "2026-09-22",
    status: "Pending",
  },
  {
    id: 4,
    reviewer: "Sneha Roy",
    property: "Royal Palace Hotel",
    rating: 3,
    review:
      "The hotel was good overall, but the room service could have been faster.",
    date: "2026-09-18",
    status: "Approved",
  },
  {
    id: 5,
    reviewer: "Arjun Mehta",
    property: "Forest View Cottage",
    rating: 5,
    review:
      "Beautiful cottage surrounded by nature. Perfect place for a relaxing weekend.",
    date: "2026-09-15",
    status: "Pending",
  },
  {
    id: 6,
    reviewer: "Neha Singh",
    property: "Lake View Residency",
    rating: 2,
    review:
      "The location was nice, but the overall experience did not meet my expectations.",
    date: "2026-09-10",
    status: "Rejected",
  },
];

function AdminReviews() {
  const [reviews, setReviews] = useState(initialReviews);

  const [searchTerm, setSearchTerm] = useState("");
  const [ratingFilter, setRatingFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const [selectedReview, setSelectedReview] = useState(null);
  const [showViewModal, setShowViewModal] = useState(false);

  const filteredReviews = useMemo(() => {
    return reviews.filter((review) => {
      const search = searchTerm.toLowerCase().trim();

      const matchesSearch =
        !search ||
        review.reviewer.toLowerCase().includes(search) ||
        review.property.toLowerCase().includes(search) ||
        review.review.toLowerCase().includes(search);

      const matchesRating =
        ratingFilter === "All" || review.rating === Number(ratingFilter);

      const matchesStatus =
        statusFilter === "All" || review.status === statusFilter;

      return matchesSearch && matchesRating && matchesStatus;
    });
  }, [reviews, searchTerm, ratingFilter, statusFilter]);

  const totalReviews = reviews.length;

  const approvedReviews = reviews.filter(
    (review) => review.status === "Approved",
  ).length;

  const pendingReviews = reviews.filter(
    (review) => review.status === "Pending",
  ).length;

  const averageRating =
    totalReviews > 0
      ? (
          reviews.reduce((total, review) => total + review.rating, 0) /
          totalReviews
        ).toFixed(1)
      : "0.0";

  const clearFilters = () => {
    setSearchTerm("");
    setRatingFilter("All");
    setStatusFilter("All");
  };

  const handleView = (review) => {
    setSelectedReview(review);
    setShowViewModal(true);
  };

  const handleStatusChange = (id, status) => {
    setReviews((currentReviews) =>
      currentReviews.map((review) =>
        review.id === id ? { ...review, status } : review,
      ),
    );

    if (selectedReview?.id === id) {
      setSelectedReview((currentReview) =>
        currentReview ? { ...currentReview, status } : currentReview,
      );
    }
  };

  const handleDelete = (id) => {
    const review = reviews.find((item) => item.id === id);

    if (!review) {
      return;
    }

    const confirmed = window.confirm(`Delete review from ${review.reviewer}?`);

    if (!confirmed) {
      return;
    }

    setReviews((currentReviews) =>
      currentReviews.filter((item) => item.id !== id),
    );

    if (selectedReview?.id === id) {
      setSelectedReview(null);
      setShowViewModal(false);
    }
  };

  const renderStars = (rating) => {
    return (
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <FaStar
            key={star}
            className={star <= rating ? "text-yellow-400" : "text-gray-300"}
          />
        ))}
      </div>
    );
  };

  const getStatusClasses = (status) => {
    if (status === "Approved") {
      return "bg-green-100 text-green-700";
    }

    if (status === "Pending") {
      return "bg-yellow-100 text-yellow-700";
    }

    return "bg-red-100 text-red-700";
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Reviews</h1>

        <p className="mt-1 text-sm text-gray-500">
          Manage customer reviews and ratings.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Total Reviews</p>

          <div className="mt-2 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-800">{totalReviews}</h2>

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-blue-600">
              <FaStar />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Average Rating</p>

          <div className="mt-2 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-800">
              {averageRating}
            </h2>

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-yellow-100 text-yellow-500">
              <FaStar />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Approved Reviews</p>

          <div className="mt-2 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-800">
              {approvedReviews}
            </h2>

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-green-600">
              <FaCheck />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Pending Reviews</p>

          <div className="mt-2 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-800">
              {pendingReviews}
            </h2>

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-100 text-orange-600">
              <FaClock />
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
        <div className="flex flex-col gap-3 md:flex-row justify-between">
          {/* Search */}
          <div className="relative flex-2">
            <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />

            <input
              type="text"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search reviewer, property or review..."
              className="h-11 w-full rounded-lg border border-gray-300 bg-white pl-[35px] text-sm text-gray-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {/* Rating */}
          <div className="md:flex-1">
            <select
              value={ratingFilter}
              onChange={(event) => setRatingFilter(event.target.value)}
              className="h-11 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm text-gray-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              <option value="All">All Ratings</option>
              <option value="5">5 Stars</option>
              <option value="4">4 Stars</option>
              <option value="3">3 Stars</option>
              <option value="2">2 Stars</option>
              <option value="1">1 Star</option>
            </select>
          </div>

          {/* Status */}
          <div className="md:flex-1">
            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              className="h-11 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm text-gray-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              <option value="All">All Status</option>
              <option value="Approved">Approved</option>
              <option value="Pending">Pending</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>

          {/* Clear */}
          <button
            type="button"
            onClick={clearFilters}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-gray-300 px-4 text-sm font-medium text-gray-600 transition hover:bg-gray-50 md:w-24 md:flex-none"
          >
            <FaTimes />
            Clear
          </button>
        </div>
      </div>

      {/* Results Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <FaFilter className="text-gray-400" />

          <span>
            Showing{" "}
            <span className="font-semibold text-gray-800">
              {filteredReviews.length}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-gray-800">
              {reviews.length}
            </span>{" "}
            reviews
          </span>
        </div>
      </div>

      {/* Desktop Table */}
      <div className="hidden overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm lg:block">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1000px]">
            <thead className="bg-gray-50">
              <tr className="border-b border-gray-200">
                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Reviewer
                </th>

                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Property
                </th>

                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Rating
                </th>

                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Review
                </th>

                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Date
                </th>

                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Status
                </th>

                <th className="px-5 py-4 text-right text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {filteredReviews.length > 0 ? (
                filteredReviews.map((review) => (
                  <tr
                    key={review.id}
                    className="border-b border-gray-100 last:border-b-0 hover:bg-gray-50"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <FaUserCircle className="text-3xl text-gray-300" />

                        <div>
                          <p className="font-medium text-gray-800">
                            {review.reviewer}
                          </p>

                          <p className="text-xs text-gray-400">Customer</p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-sm font-medium text-gray-700">
                        {review.property}
                      </p>
                    </td>

                    <td className="px-5 py-4">{renderStars(review.rating)}</td>

                    <td className="max-w-xs px-5 py-4">
                      <p className="truncate text-sm text-gray-600">
                        {review.review}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-sm text-gray-500">
                      {review.date}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${getStatusClasses(
                          review.status,
                        )}`}
                      >
                        {review.status}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => handleView(review)}
                          title="View Review"
                          className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
                        >
                          <FaEye />
                        </button>

                        {review.status === "Pending" && (
                          <>
                            <button
                              type="button"
                              onClick={() =>
                                handleStatusChange(review.id, "Approved")
                              }
                              title="Approve Review"
                              className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition hover:border-green-200 hover:bg-green-50 hover:text-green-600"
                            >
                              <FaCheck />
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                handleStatusChange(review.id, "Rejected")
                              }
                              title="Reject Review"
                              className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                            >
                              <FaTimes />
                            </button>
                          </>
                        )}

                        <button
                          type="button"
                          onClick={() => handleDelete(review.id)}
                          title="Delete Review"
                          className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="px-5 py-12 text-center">
                    <FaStar className="mx-auto text-3xl text-gray-300" />

                    <p className="mt-3 text-sm font-medium text-gray-600">
                      No reviews found
                    </p>

                    <p className="mt-1 text-xs text-gray-400">
                      Try changing your search or filters.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile / Tablet Cards */}
      <div className="space-y-4 lg:hidden">
        {filteredReviews.length > 0 ? (
          filteredReviews.map((review) => (
            <div
              key={review.id}
              className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <FaUserCircle className="text-3xl text-gray-300" />

                  <div>
                    <p className="font-medium text-gray-800">
                      {review.reviewer}
                    </p>

                    <p className="text-xs text-gray-500">{review.property}</p>
                  </div>
                </div>

                <span
                  className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium ${getStatusClasses(
                    review.status,
                  )}`}
                >
                  {review.status}
                </span>
              </div>

              <div className="mt-4 flex items-center justify-between">
                {renderStars(review.rating)}

                <span className="text-xs text-gray-400">{review.date}</span>
              </div>

              <p className="mt-3 text-sm leading-6 text-gray-600">
                {review.review}
              </p>

              <div className="mt-4 flex flex-wrap gap-2 border-t border-gray-100 pt-4">
                <button
                  type="button"
                  onClick={() => handleView(review)}
                  className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-xs font-medium text-gray-600 hover:bg-gray-50"
                >
                  <FaEye />
                  View
                </button>

                {review.status === "Pending" && (
                  <>
                    <button
                      type="button"
                      onClick={() => handleStatusChange(review.id, "Approved")}
                      className="inline-flex items-center gap-2 rounded-lg border border-green-200 px-3 py-2 text-xs font-medium text-green-600 hover:bg-green-50"
                    >
                      <FaCheck />
                      Approve
                    </button>

                    <button
                      type="button"
                      onClick={() => handleStatusChange(review.id, "Rejected")}
                      className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-50"
                    >
                      <FaTimes />
                      Reject
                    </button>
                  </>
                )}

                <button
                  type="button"
                  onClick={() => handleDelete(review.id)}
                  className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-50"
                >
                  <FaTrash />
                  Delete
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="rounded-xl border border-gray-200 bg-white px-5 py-12 text-center shadow-sm">
            <FaStar className="mx-auto text-3xl text-gray-300" />

            <p className="mt-3 text-sm font-medium text-gray-600">
              No reviews found
            </p>

            <p className="mt-1 text-xs text-gray-400">
              Try changing your search or filters.
            </p>
          </div>
        )}
      </div>

      {/* View Review Modal */}
      {showViewModal && selectedReview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
              <h2 className="text-lg font-semibold text-gray-800">
                Review Details
              </h2>

              <button
                type="button"
                onClick={() => {
                  setShowViewModal(false);
                  setSelectedReview(null);
                }}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100"
              >
                <FaTimes />
              </button>
            </div>

            <div className="space-y-5 p-5">
              <div className="flex items-center gap-3">
                <FaUserCircle className="text-4xl text-gray-300" />

                <div>
                  <p className="font-semibold text-gray-800">
                    {selectedReview.reviewer}
                  </p>

                  <p className="text-sm text-gray-500">
                    {selectedReview.property}
                  </p>
                </div>
              </div>

              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">
                  Rating
                </p>

                {renderStars(selectedReview.rating)}
              </div>

              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">
                  Review
                </p>

                <p className="rounded-lg bg-gray-50 p-4 text-sm leading-6 text-gray-600">
                  {selectedReview.review}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-gray-400">Date</p>

                  <p className="mt-1 text-sm font-medium text-gray-700">
                    {selectedReview.date}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-400">Status</p>

                  <span
                    className={`mt-1 inline-flex rounded-full px-3 py-1 text-xs font-medium ${getStatusClasses(
                      selectedReview.status,
                    )}`}
                  >
                    {selectedReview.status}
                  </span>
                </div>
              </div>

              {selectedReview.status === "Pending" && (
                <div className="flex gap-3 border-t border-gray-100 pt-4">
                  <button
                    type="button"
                    onClick={() =>
                      handleStatusChange(selectedReview.id, "Approved")
                    }
                    className="flex-1 rounded-lg bg-green-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-green-700"
                  >
                    Approve Review
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      handleStatusChange(selectedReview.id, "Rejected")
                    }
                    className="flex-1 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-red-700"
                  >
                    Reject Review
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminReviews;
