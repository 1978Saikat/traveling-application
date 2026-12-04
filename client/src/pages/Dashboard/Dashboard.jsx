import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

import hotels from "@/data/hotels";
import homestays from "@/data/homestays";
import {
  FaCalendarCheck,
  FaClock,
  FaCheckCircle,
  FaHeart,
  FaHotel,
  FaHome,
  FaMapMarkerAlt,
  FaUsers,
  FaArrowRight,
} from "react-icons/fa";
import SEO from "@/components/seo/SEO";
import StructuredData from "@/components/seo/StructuredData";
const himalayanFamilyHomestayImage =
  "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=900";

const stats = [
  {
    label: "Total Bookings",
    value: "08",
    icon: FaCalendarCheck,
  },
  {
    label: "Upcoming Trips",
    value: "02",
    icon: FaClock,
  },
  {
    label: "Completed Trips",
    value: "06",
    icon: FaCheckCircle,
  },
  {
    label: "Saved Places",
    value: "12",
    icon: FaHeart,
  },
];

// const recentBookings = [
//   {
//     id: "TM-1008",
//     property: "Himalayan Family Homestay",
//     location: "Manali, Himachal Pradesh",
//     type: "Homestay",
//     dates: "12 Oct 2026 - 15 Oct 2026",
//     status: "Upcoming",
//   },
//   {
//     id: "TM-1007",
//     property: "Mountain View Hotel",
//     location: "Shimla, Himachal Pradesh",
//     type: "Hotel",
//     dates: "20 Sep 2026 - 22 Sep 2026",
//     status: "Completed",
//   },
//   {
//     id: "TM-1006",
//     property: "Riverside Retreat",
//     location: "Rishikesh, Uttarakhand",
//     type: "Homestay",
//     dates: "05 Aug 2026 - 07 Aug 2026",
//     status: "Completed",
//   },
// ];

export default function Dashboard() {
  const [recentBookings, setRecentBookings] = useState([]);

  useEffect(() => {
    try {
      const savedBookings = JSON.parse(
        localStorage.getItem("travelmateBookings") || "[]",
      );

      if (!Array.isArray(savedBookings)) {
        setRecentBookings([]);
        return;
      }

      // Sort bookings by creation date (newest first)
      const sortedBookings = [...savedBookings]
        .filter(
          (booking) =>
            booking.propertyType &&
            booking.propertyId !== undefined &&
            booking.propertyId !== null,
        )
        .sort(
          (a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0),
        );

      setRecentBookings(sortedBookings.slice(0, 5));
    } catch (error) {
      console.error("Unable to load recent bookings:", error);
      setRecentBookings([]);
    }
  }, []);
  return (
    <>
      <SEO
        title="My Dashboard | Traveling"
        description="Manage your bookings, upcoming trips, saved places and travel activities from your Traveling dashboard."
      />

      <StructuredData
        type="WebPage"
        data={{
          name: "My Dashboard",
          description:
            "Traveling user dashboard for managing bookings and trips.",
        }}
      />

      <section className="bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          {/* Dashboard Header */}
          <div className="mb-8">
            <p className="mb-1 text-sm font-medium text-sky-600">
              My Dashboard
            </p>

            <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              Welcome back, User!
            </h1>

            <p className="mt-2 text-sm text-slate-500 sm:text-base">
              Manage your bookings, trips and favorite places from one place.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {stats.map(({ label, value, icon: Icon }) => (
              <div
                key={label}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium text-slate-500 sm:text-sm">
                      {label}
                    </p>

                    <p className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
                      {value}
                    </p>
                  </div>

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-sky-600">
                    <Icon size={18} />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Main Content */}
          <div className="mt-8 grid gap-8 lg:grid-cols-3">
            {/* Upcoming Booking */}
            <div className="lg:col-span-2">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-slate-900 sm:text-xl">
                    Upcoming Booking
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    Your next travel stay
                  </p>
                </div>

                <Link
                  to="/booking"
                  className="hidden items-center gap-1 text-sm font-medium text-sky-600 transition hover:text-sky-700 sm:flex"
                >
                  View Booking
                  <FaArrowRight size={12} />
                </Link>
              </div>

              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="grid md:grid-cols-5">
                  {/* Image Placeholder */}
                  <div className="min-h-52 overflow-hidden md:col-span-2 md:min-h-full">
                    <img
                      src={himalayanFamilyHomestayImage}
                      alt="Himalayan Family Homestay"
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="p-5 sm:p-6 md:col-span-3">
                    <div className="mb-4 flex items-start justify-between gap-3">
                      <div>
                        <span className="inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-600">
                          Upcoming
                        </span>

                        <h3 className="mt-3 text-lg font-bold text-slate-900">
                          Himalayan Family Homestay
                        </h3>
                      </div>
                    </div>

                    <div className="space-y-3 text-sm text-slate-500">
                      <div className="flex items-center gap-2">
                        <FaMapMarkerAlt className="shrink-0 text-sky-500" />
                        <span>Manali, Himachal Pradesh</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <FaCalendarCheck className="shrink-0 text-sky-500" />
                        <span>12 Oct 2026 - 15 Oct 2026</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <FaUsers className="shrink-0 text-sky-500" />
                        <span>2 Guests</span>
                      </div>
                    </div>

                    <div className="mt-5 border-t border-slate-100 pt-4">
                      <p className="text-xs text-slate-400">Booking ID</p>

                      <p className="mt-1 text-sm font-semibold text-slate-700">
                        TM-1008
                      </p>
                    </div>

                    <Link
                      to="/booking"
                      className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-medium text-white transition hover:bg-slate-800 sm:w-auto"
                    >
                      View Booking
                      <FaArrowRight size={12} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div>
              <div className="mb-4">
                <h2 className="text-lg font-bold text-slate-900 sm:text-xl">
                  Quick Actions
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Start planning your next trip
                </p>
              </div>

              <div className="space-y-3">
                <Link
                  to="/hotels"
                  className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-sky-200 hover:shadow-md"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
                    <FaHotel size={18} />
                  </div>

                  <div className="flex-1">
                    <h3 className="text-sm font-semibold text-slate-900">
                      Explore Hotels
                    </h3>

                    <p className="mt-1 text-xs text-slate-500">
                      Find your perfect stay
                    </p>
                  </div>

                  <FaArrowRight
                    size={13}
                    className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-sky-600"
                  />
                </Link>

                <Link
                  to="/homestays"
                  className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-sky-200 hover:shadow-md"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <FaHome size={18} />
                  </div>

                  <div className="flex-1">
                    <h3 className="text-sm font-semibold text-slate-900">
                      Explore Homestays
                    </h3>

                    <p className="mt-1 text-xs text-slate-500">
                      Stay like a local
                    </p>
                  </div>

                  <FaArrowRight
                    size={13}
                    className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-sky-600"
                  />
                </Link>

                <Link
                  to="/search"
                  className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-sky-200 hover:shadow-md"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                    <FaMapMarkerAlt size={18} />
                  </div>

                  <div className="flex-1">
                    <h3 className="text-sm font-semibold text-slate-900">
                      Explore Destinations
                    </h3>

                    <p className="mt-1 text-xs text-slate-500">
                      Discover new places
                    </p>
                  </div>

                  <FaArrowRight
                    size={13}
                    className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-sky-600"
                  />
                </Link>
              </div>
            </div>
          </div>

          {/* Recent Bookings */}
          <div className="mt-8">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-slate-900 sm:text-xl">
                  Recent Bookings
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Your latest travel activity
                </p>
              </div>

              <Link
                to="/booking"
                className="flex items-center gap-1 text-sm font-medium text-sky-600 transition hover:text-sky-700"
              >
                View All
                <FaArrowRight size={12} />
              </Link>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="divide-y divide-slate-100">
                {recentBookings.length > 0 ? (
                  recentBookings.map((booking) => {
                    // Find the selected property
                    const propertyList =
                      booking.propertyType === "hotel" ? hotels : homestays;

                    const property = propertyList.find(
                      (item) =>
                        item.id === booking.propertyId ||
                        item.slug === booking.propertySlug,
                    );

                    const propertyName =
                      property?.name ||
                      booking.propertyName ||
                      "Property details unavailable";

                    const propertyLocation = property?.location;

                    const locationText =
                      typeof propertyLocation === "string"
                        ? propertyLocation
                        : propertyLocation?.address ||
                          [propertyLocation?.city, propertyLocation?.state]
                            .filter(Boolean)
                            .join(", ") ||
                          property?.address ||
                          "Location not available";

                    // Booking and payment statuses
                    const bookingStatus =
                      booking.bookingStatus || "Payment Pending";

                    const paymentStatus =
                      booking.paymentStatus || "Not Submitted";

                    const bookingStatusLabel =
                      bookingStatus === "Confirmed"
                        ? "Payment Done"
                        : bookingStatus;

                    const paymentStatusLabel =
                      paymentStatus === "Verified"
                        ? "Verification Completed"
                        : paymentStatus;

                    // Booking status styling
                    const bookingStatusClass =
                      bookingStatus === "Confirmed"
                        ? "bg-emerald-50 text-emerald-600"
                        : bookingStatus === "Payment Verification Pending"
                          ? "bg-amber-50 text-amber-600"
                          : bookingStatus === "Payment Rejected"
                            ? "bg-red-50 text-red-600"
                            : "bg-slate-100 text-slate-600";

                    // Payment status styling
                    const paymentStatusClass =
                      paymentStatus === "Verified"
                        ? "bg-emerald-50 text-emerald-600"
                        : paymentStatus === "Pending Verification"
                          ? "bg-amber-50 text-amber-600"
                          : paymentStatus === "Rejected"
                            ? "bg-red-50 text-red-600"
                            : "bg-slate-100 text-slate-600";

                    return (
                      <div
                        key={booking.id}
                        className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5"
                      >
                        {/* Property Information */}
                        <div className="flex min-w-0 items-start gap-4">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-500">
                            {booking.propertyType === "hotel" ? (
                              <FaHotel size={17} />
                            ) : (
                              <FaHome size={17} />
                            )}
                          </div>

                          <div className="min-w-0">
                            <h3 className="truncate text-sm font-semibold text-slate-900">
                              {propertyName}
                            </h3>

                            <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                              <FaMapMarkerAlt size={10} />
                              {locationText}
                            </p>

                            <p className="mt-1 text-xs text-slate-400">
                              {booking.guests} Guests
                            </p>
                          </div>
                        </div>

                        {/* Booking and Payment Status */}
                        <div className="flex flex-wrap items-center gap-2 sm:justify-end justify-between">
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-medium ${bookingStatusClass}`}
                          >
                            {/* {bookingStatus} */}
                            {bookingStatusLabel}
                          </span>

                          <span
                            className={`rounded-full px-3 py-1 text-xs font-medium ${paymentStatusClass}`}
                          >
                            {/* {paymentStatus} */}
                            {paymentStatusLabel}
                          </span>

                          <span className="text-xs font-medium text-slate-400">
                            {booking.id}
                          </span>

                          {/* Complete Payment Button */}
                          {paymentStatus === "Not Submitted" && (
                            <Link
                              to="/payment"
                              state={{
                                propertyType: booking.propertyType,
                                propertyId: booking.propertyId,
                                propertySlug: booking.propertySlug,
                                guests: booking.guests,
                                bookingId: booking.id,
                              }}
                              className="rounded-lg bg-sky-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-sky-700"
                            >
                              Complete Payment
                            </Link>
                          )}
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="p-8 text-center">
                    <p className="text-sm font-medium text-slate-600">
                      No bookings found.
                    </p>

                    <p className="mt-1 text-xs text-slate-400">
                      Your bookings will appear here once you make a
                      reservation.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
