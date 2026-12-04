import { Link, useParams } from "react-router-dom";
import { useMemo, useState } from "react";

import adminBookings from "@/data/adminBookings";

// const bookingsData = [
//   {
//     id: "BK-1024",
//     guest: "Rahul Sharma",
//     email: "rahul.sharma@example.com",
//     phone: "+91 98765 43210",
//     property: "The Himalayan Retreat",
//     type: "Hotel",
//     room: "Deluxe Mountain View",
//     checkIn: "24 Sep 2026",
//     checkOut: "27 Sep 2026",
//     guests: 2,
//     nights: 3,
//     amount: 8499,
//     paymentStatus: "Paid",
//     paymentMethod: "Credit Card",
//     status: "Confirmed",
//   },
//   {
//     id: "BK-1023",
//     guest: "Priya Das",
//     email: "priya.das@example.com",
//     phone: "+91 98765 12345",
//     property: "Himalayan Family Homestay",
//     type: "Homestay",
//     room: "Family Room",
//     checkIn: "23 Sep 2026",
//     checkOut: "25 Sep 2026",
//     guests: 3,
//     nights: 2,
//     amount: 5798,
//     paymentStatus: "Pending",
//     paymentMethod: "UPI",
//     status: "Pending",
//   },
//   {
//     id: "BK-1022",
//     guest: "Amit Roy",
//     email: "amit.roy@example.com",
//     phone: "+91 98123 45678",
//     property: "Royal Palace Hotel",
//     type: "Hotel",
//     room: "Premium Suite",
//     checkIn: "22 Sep 2026",
//     checkOut: "26 Sep 2026",
//     guests: 2,
//     nights: 4,
//     amount: 17998,
//     paymentStatus: "Paid",
//     paymentMethod: "Credit Card",
//     status: "Confirmed",
//   },
//   {
//     id: "BK-1021",
//     guest: "Sneha Kapoor",
//     email: "sneha.kapoor@example.com",
//     phone: "+91 97654 32109",
//     property: "Green Valley Homestay",
//     type: "Homestay",
//     room: "Garden Room",
//     checkIn: "21 Sep 2026",
//     checkOut: "23 Sep 2026",
//     guests: 2,
//     nights: 2,
//     amount: 7797,
//     paymentStatus: "Refunded",
//     paymentMethod: "UPI",
//     status: "Cancelled",
//   },
//   {
//     id: "BK-1020",
//     guest: "Arjun Mehta",
//     email: "arjun.mehta@example.com",
//     phone: "+91 99887 66554",
//     property: "Mountain View Resort",
//     type: "Hotel",
//     room: "Mountain View Room",
//     checkIn: "20 Sep 2026",
//     checkOut: "22 Sep 2026",
//     guests: 2,
//     nights: 2,
//     amount: 6499,
//     paymentStatus: "Paid",
//     paymentMethod: "UPI",
//     status: "Confirmed",
//   },
//   {
//     id: "BK-1019",
//     guest: "Neha Gupta",
//     email: "neha.gupta@example.com",
//     phone: "+91 91234 56789",
//     property: "Himalayan Family Homestay",
//     type: "Homestay",
//     room: "Standard Room",
//     checkIn: "19 Sep 2026",
//     checkOut: "21 Sep 2026",
//     guests: 2,
//     nights: 2,
//     amount: 4599,
//     paymentStatus: "Pending",
//     paymentMethod: "UPI",
//     status: "Pending",
//   },
//   {
//     id: "BK-1018",
//     guest: "Rohit Sen",
//     email: "rohit.sen@example.com",
//     phone: "+91 93456 78901",
//     property: "Royal Palace Hotel",
//     type: "Hotel",
//     room: "Executive Room",
//     checkIn: "18 Sep 2026",
//     checkOut: "20 Sep 2026",
//     guests: 2,
//     nights: 2,
//     amount: 9999,
//     paymentStatus: "Paid",
//     paymentMethod: "Credit Card",
//     status: "Confirmed",
//   },
// ];

const BOOKINGS_KEY = "travelmateBookings";
const PAYMENTS_KEY = "travelmatePaymentSubmissions";

const readStorage = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key) || "[]");
  } catch {
    return [];
  }
};

const formatDate = (value) => {
  if (!value) return "Not provided";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
};

const statusStyles = {
  Confirmed: "bg-green-50 text-green-700 ring-green-600/20",
  Pending: "bg-yellow-50 text-yellow-700 ring-yellow-600/20",
  Cancelled: "bg-red-50 text-red-700 ring-red-600/20",
  "Payment Pending": "bg-yellow-50 text-yellow-700 ring-yellow-600/20",
  "Payment Verification Pending": "bg-amber-50 text-amber-700 ring-amber-600/20",
  "Payment Rejected": "bg-red-50 text-red-700 ring-red-600/20",
};

const paymentStyles = {
  Paid: "bg-green-50 text-green-700 ring-green-600/20",
  Verified: "bg-green-50 text-green-700 ring-green-600/20",
  Pending: "bg-yellow-50 text-yellow-700 ring-yellow-600/20",
  "Pending Verification": "bg-amber-50 text-amber-700 ring-amber-600/20",
  "Not Submitted": "bg-gray-100 text-gray-600 ring-gray-500/20",
  Rejected: "bg-red-50 text-red-700 ring-red-600/20",
  Refunded: "bg-gray-100 text-gray-600 ring-gray-500/20",
};

const AdminBookingDetails = () => {
  const { bookingId } = useParams();
  const [refreshKey, setRefreshKey] = useState(0);
  const [bookingStatus, setBookingStatus] = useState(null);
  const [isEditMode, setIsEditMode] = useState(false);

  const { booking, paymentSubmission, isLiveBooking } = useMemo(() => {
    const storedBookings = readStorage(BOOKINGS_KEY);
    const submissions = readStorage(PAYMENTS_KEY);
    const storedBooking = storedBookings.find((item) => item.id === bookingId);
    const submission = submissions.find((item) => item.bookingId === bookingId);

    if (storedBooking) {
      return {
        isLiveBooking: true,
        paymentSubmission: submission || null,
        booking: {
          id: storedBooking.id,
          guest: storedBooking.guestName || storedBooking.guest || "Customer",
          email: storedBooking.email || "Not provided",
          phone: storedBooking.phone || "Not provided",
          property: submission?.propertyName || storedBooking.propertyName || storedBooking.property || `${storedBooking.propertyType || "Property"} booking`,
          type: storedBooking.propertyType === "homestay" ? "Homestay" : storedBooking.propertyType === "hotel" ? "Hotel" : storedBooking.propertyType || "Booking",
          room: storedBooking.roomName || storedBooking.room || "Not provided",
          checkIn: formatDate(storedBooking.checkIn || storedBooking.checkInDate),
          checkOut: formatDate(storedBooking.checkOut || storedBooking.checkOutDate),
          guests: storedBooking.guests ?? submission?.guests ?? "Not provided",
          nights: storedBooking.nights ?? "Not provided",
          amount: Number(storedBooking.totalAmount ?? storedBooking.amount ?? submission?.amount ?? 0),
          paymentStatus: storedBooking.paymentStatus || "Not Submitted",
          paymentMethod: submission?.paymentMethod || "Not submitted",
          status: storedBooking.bookingStatus || storedBooking.status || "Payment Pending",
        },
      };
    }

    return {
      booking: adminBookings.find((item) => item.id === bookingId),
      paymentSubmission: null,
      isLiveBooking: false,
    };
  }, [bookingId, refreshKey]);

  const currentStatus = bookingStatus || booking?.status;

  const updatePaymentDecision = (decision) => {
    const now = new Date().toISOString();
    const storedBookings = readStorage(BOOKINGS_KEY);
    const submissions = readStorage(PAYMENTS_KEY);

    const updatedBookings = storedBookings.map((item) =>
      item.id === bookingId
        ? {
            ...item,
            bookingStatus: decision === "approve" ? "Confirmed" : "Payment Rejected",
            paymentStatus: decision === "approve" ? "Verified" : "Rejected",
            ...(decision === "approve" ? { verifiedAt: now } : { rejectedAt: now }),
            updatedAt: now,
          }
        : item,
    );

    const updatedSubmissions = submissions.map((item) =>
      item.bookingId === bookingId
        ? {
            ...item,
            paymentStatus: decision === "approve" ? "Verified" : "Rejected",
            ...(decision === "approve"
              ? { verifiedAt: now, verifiedBy: "admin" }
              : { rejectedAt: now, rejectionReason: "Payment details could not be verified." }),
          }
        : item,
    );

    localStorage.setItem(BOOKINGS_KEY, JSON.stringify(updatedBookings));
    localStorage.setItem(PAYMENTS_KEY, JSON.stringify(updatedSubmissions));
    setBookingStatus(decision === "approve" ? "Confirmed" : "Payment Rejected");
    setRefreshKey((value) => value + 1);
  };

  if (!booking) {
    return (
      <div>
        <div className="rounded-xl border border-gray-200 bg-white p-8 text-center shadow-sm">
          <h1 className="text-xl font-semibold text-gray-900">
            Booking not found
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            The booking you are looking for does not exist.
          </p>

          <Link
            to="/admin/bookings"
            className="mt-5 inline-flex rounded-lg bg-gray-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-gray-800"
          >
            Back to Bookings
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Page header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Link
              to="/admin/bookings"
              className="transition hover:text-gray-900"
            >
              Bookings
            </Link>

            <span>/</span>

            <span>{booking.id}</span>
          </div>

          <h1 className="mt-3 text-2xl font-bold text-gray-900">
            Booking {booking.id}
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            View complete booking information.
          </p>
        </div>

        <span
          className={`inline-flex w-fit rounded-full px-3 py-1.5 text-sm font-medium ring-1 ring-inset ${
            statusStyles[currentStatus] || "bg-gray-100 text-gray-600 ring-gray-500/20"
          }`}
        >
          {currentStatus}
        </span>

        <div className="flex flex-wrap items-center gap-2">
          {isLiveBooking && paymentSubmission?.paymentStatus === "Pending Verification" && (
            <>
              <button
                type="button"
                onClick={() => updatePaymentDecision("approve")}
                className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-green-700"
              >
                Approve Payment
              </button>
              <button
                type="button"
                onClick={() => {
                  const confirmed = window.confirm("Are you sure you want to reject this payment submission?");
                  if (confirmed) updatePaymentDecision("reject");
                }}
                className="rounded-lg border border-red-200 bg-white px-4 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
              >
                Reject Payment
              </button>
            </>
          )}

          {!isLiveBooking && currentStatus === "Pending" && (
            <button
              type="button"
              onClick={() => setBookingStatus("Confirmed")}
              className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-green-700"
            >
              Approve
            </button>
          )}

          {!isLiveBooking && currentStatus !== "Cancelled" && (
            <button
              type="button"
              onClick={() => setBookingStatus("Cancelled")}
              className="rounded-lg border border-red-200 bg-white px-4 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
            >
              Cancel
            </button>
          )}

          <button
            type="button"
            onClick={() => setIsEditMode(true)}
            className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
          >
            Edit
          </button>
        </div>
      </div>

      {isEditMode && (
        <div className="mt-6 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-base font-semibold text-gray-900">
                Edit Booking
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Update booking information.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsEditMode(false)}
              className="text-sm font-medium text-gray-500 hover:text-gray-900"
            >
              Close
            </button>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="guest-name"
                className="text-sm font-medium text-gray-700"
              >
                Guest Name
              </label>

              <input
                id="guest-name"
                type="text"
                defaultValue={booking.guest}
                className="mt-1.5 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
              />
            </div>

            <div>
              <label
                htmlFor="guest-phone"
                className="text-sm font-medium text-gray-700"
              >
                Phone
              </label>

              <input
                id="guest-phone"
                type="text"
                defaultValue={booking.phone}
                className="mt-1.5 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
              />
            </div>

            <div>
              <label
                htmlFor="check-in"
                className="text-sm font-medium text-gray-700"
              >
                Check-in
              </label>

              <input
                id="check-in"
                type="text"
                defaultValue={booking.checkIn}
                className="mt-1.5 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
              />
            </div>

            <div>
              <label
                htmlFor="check-out"
                className="text-sm font-medium text-gray-700"
              >
                Check-out
              </label>

              <input
                id="check-out"
                type="text"
                defaultValue={booking.checkOut}
                className="mt-1.5 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
              />
            </div>
          </div>

          <div className="mt-5 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setIsEditMode(false)}
              className="rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={() => {
                setIsEditMode(false);
              }}
              className="rounded-lg bg-gray-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-gray-800"
            >
              Save Changes
            </button>
          </div>
        </div>
      )}

      {/* Main content */}
      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Left content */}
        <div className="space-y-6 xl:col-span-2">
          {/* Guest information */}
          <section className="rounded-xl border border-gray-200 bg-white shadow-sm">
            <div className="border-b border-gray-200 px-5 py-4">
              <h2 className="text-base font-semibold text-gray-900">
                Guest Information
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2">
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                  Guest Name
                </p>

                <p className="mt-1 text-sm font-medium text-gray-900">
                  {booking.guest}
                </p>
              </div>

              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                  Guests
                </p>

                <p className="mt-1 text-sm text-gray-700">
                  {booking.guests} guests
                </p>
              </div>

              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                  Email
                </p>

                <p className="mt-1 break-all text-sm text-gray-700">
                  {booking.email}
                </p>
              </div>

              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                  Phone
                </p>

                <p className="mt-1 text-sm text-gray-700">{booking.phone}</p>
              </div>
            </div>
          </section>

          {/* Property information */}
          <section className="rounded-xl border border-gray-200 bg-white shadow-sm">
            <div className="border-b border-gray-200 px-5 py-4">
              <h2 className="text-base font-semibold text-gray-900">
                Property Information
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                  Property
                </p>

                <p className="mt-1 text-sm font-medium text-gray-900">
                  {booking.property}
                </p>
              </div>

              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                  Property Type
                </p>

                <p className="mt-1 text-sm text-gray-700">{booking.type}</p>
              </div>

              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                  Room
                </p>

                <p className="mt-1 text-sm text-gray-700">{booking.room}</p>
              </div>
            </div>
          </section>

          {/* Stay information */}
          <section className="rounded-xl border border-gray-200 bg-white shadow-sm">
            <div className="border-b border-gray-200 px-5 py-4">
              <h2 className="text-base font-semibold text-gray-900">
                Stay Information
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-3">
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                  Check-in
                </p>

                <p className="mt-1 text-sm font-medium text-gray-900">
                  {booking.checkIn}
                </p>
              </div>

              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                  Check-out
                </p>

                <p className="mt-1 text-sm font-medium text-gray-900">
                  {booking.checkOut}
                </p>
              </div>

              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                  Duration
                </p>

                <p className="mt-1 text-sm text-gray-700">
                  {booking.nights} nights
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* Right content */}
        <div className="space-y-6">
          {/* Payment */}
          <section className="rounded-xl border border-gray-200 bg-white shadow-sm">
            <div className="border-b border-gray-200 px-5 py-4">
              <h2 className="text-base font-semibold text-gray-900">Payment</h2>
            </div>

            <div className="space-y-5 p-5">
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                  Total Amount
                </p>

                <p className="mt-1 text-2xl font-bold text-gray-900">
                  ₹{booking.amount.toLocaleString("en-IN")}
                </p>
              </div>

              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                  Payment Status
                </p>

                <span
                  className={`mt-2 inline-flex rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${
                    paymentStyles[booking.paymentStatus] || "bg-gray-100 text-gray-600 ring-gray-500/20"
                  }`}
                >
                  {booking.paymentStatus}
                </span>
              </div>

              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                  Payment Method
                </p>

                <p className="mt-1 text-sm text-gray-700">
                  {booking.paymentMethod}
                </p>
              </div>

              {paymentSubmission && (
                <>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-gray-400">Transaction Reference</p>
                    <p className="mt-1 break-all text-sm font-medium text-gray-900">{paymentSubmission.transactionReference || "Not provided"}</p>
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-gray-400">Payment Date</p>
                    <p className="mt-1 text-sm text-gray-700">{formatDate(paymentSubmission.paymentDate)}</p>
                  </div>
                  {paymentSubmission.remarks && (
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wide text-gray-400">Remarks</p>
                      <p className="mt-1 text-sm text-gray-700">{paymentSubmission.remarks}</p>
                    </div>
                  )}
                </>
              )}
            </div>
          </section>

          {/* Booking summary */}
          <section className="rounded-xl border border-gray-200 bg-white shadow-sm">
            <div className="border-b border-gray-200 px-5 py-4">
              <h2 className="text-base font-semibold text-gray-900">
                Booking Summary
              </h2>
            </div>

            <div className="space-y-4 p-5">
              <div className="flex items-center justify-between gap-4">
                <span className="text-sm text-gray-500">Booking ID</span>

                <span className="text-sm font-medium text-gray-900">
                  {booking.id}
                </span>
              </div>

              <div className="flex items-center justify-between gap-4">
                <span className="text-sm text-gray-500">Property</span>

                <span className="max-w-44 text-right text-sm font-medium text-gray-900">
                  {booking.property}
                </span>
              </div>

              <div className="flex items-center justify-between gap-4">
                <span className="text-sm text-gray-500">Guests</span>

                <span className="text-sm font-medium text-gray-900">
                  {booking.guests}
                </span>
              </div>

              <div className="flex items-center justify-between gap-4">
                <span className="text-sm text-gray-500">Nights</span>

                <span className="text-sm font-medium text-gray-900">
                  {booking.nights}
                </span>
              </div>

              <div className="border-t border-gray-200 pt-4">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm font-medium text-gray-700">
                    Total
                  </span>

                  <span className="text-base font-bold text-gray-900">
                    ₹{booking.amount.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>
            </div>
          </section>

          <Link
            to="/admin/bookings"
            className="flex w-full items-center justify-center rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
          >
            Back to All Bookings
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminBookingDetails;
