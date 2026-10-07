import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import adminBookings from "@/data/adminBookings";

// const bookingsData = [
//   {
//     id: "BK-1024",
//     guest: "Rahul Sharma",
//     property: "The Himalayan Retreat",
//     type: "Hotel",
//     checkIn: "24 Sep 2026",
//     checkOut: "27 Sep 2026",
//     amount: 8499,
//     status: "Confirmed",
//   },
//   {
//     id: "BK-1023",
//     guest: "Priya Das",
//     property: "Himalayan Family Homestay",
//     type: "Homestay",
//     checkIn: "23 Sep 2026",
//     checkOut: "25 Sep 2026",
//     amount: 5798,
//     status: "Pending",
//   },
//   {
//     id: "BK-1022",
//     guest: "Amit Roy",
//     property: "Royal Palace Hotel",
//     type: "Hotel",
//     checkIn: "22 Sep 2026",
//     checkOut: "26 Sep 2026",
//     amount: 17998,
//     status: "Confirmed",
//   },
//   {
//     id: "BK-1021",
//     guest: "Sneha Kapoor",
//     property: "Green Valley Homestay",
//     type: "Homestay",
//     checkIn: "21 Sep 2026",
//     checkOut: "23 Sep 2026",
//     amount: 7797,
//     status: "Cancelled",
//   },
//   {
//     id: "BK-1020",
//     guest: "Arjun Mehta",
//     property: "Mountain View Resort",
//     type: "Hotel",
//     checkIn: "20 Sep 2026",
//     checkOut: "22 Sep 2026",
//     amount: 6499,
//     status: "Confirmed",
//   },
//   {
//     id: "BK-1019",
//     guest: "Neha Gupta",
//     property: "Himalayan Family Homestay",
//     type: "Homestay",
//     checkIn: "19 Sep 2026",
//     checkOut: "21 Sep 2026",
//     amount: 4599,
//     status: "Pending",
//   },
//   {
//     id: "BK-1018",
//     guest: "Rohit Sen",
//     property: "Royal Palace Hotel",
//     type: "Hotel",
//     checkIn: "18 Sep 2026",
//     checkOut: "20 Sep 2026",
//     amount: 9999,
//     status: "Confirmed",
//   },
// ];

const statusStyles = {
  Confirmed: "bg-green-50 text-green-700 ring-green-600/20",
  Pending: "bg-yellow-50 text-yellow-700 ring-yellow-600/20",
  Cancelled: "bg-red-50 text-red-700 ring-red-600/20",
};

const AdminBookings = () => {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredBookings = useMemo(() => {
    const searchValue = search.trim().toLowerCase();

    return adminBookings.filter((booking) => {
      const matchesSearch =
        !searchValue ||
        booking.id.toLowerCase().includes(searchValue) ||
        booking.guest.toLowerCase().includes(searchValue) ||
        booking.property.toLowerCase().includes(searchValue);

      const matchesStatus =
        statusFilter === "All" || booking.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [search, statusFilter]);

//   const totalBookings = bookingsData.length;
    const totalBookings = adminBookings.length;

  const confirmedBookings = adminBookings.filter(
    (booking) => booking.status === "Confirmed",
  ).length;

  const pendingBookings = adminBookings.filter(
    (booking) => booking.status === "Pending",
  ).length;

  const cancelledBookings = adminBookings.filter(
    (booking) => booking.status === "Cancelled",
  ).length;

  return (
    <div>
      {/* Page heading */}
      <div>
        <p className="text-sm text-gray-500">Management</p>

        <h1 className="mt-1 text-2xl font-bold text-gray-900">Bookings</h1>

        <p className="mt-1 text-sm text-gray-500">
          Manage and monitor all customer bookings.
        </p>
      </div>

      {/* Summary cards */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Total Bookings</p>

          <p className="mt-2 text-2xl font-bold text-gray-900">
            {totalBookings}
          </p>

          <p className="mt-1 text-xs text-gray-400">All bookings</p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Confirmed</p>

          <p className="mt-2 text-2xl font-bold text-green-600">
            {confirmedBookings}
          </p>

          <p className="mt-1 text-xs text-gray-400">Active bookings</p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Pending</p>

          <p className="mt-2 text-2xl font-bold text-yellow-600">
            {pendingBookings}
          </p>

          <p className="mt-1 text-xs text-gray-400">Awaiting confirmation</p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Cancelled</p>

          <p className="mt-2 text-2xl font-bold text-red-600">
            {cancelledBookings}
          </p>

          <p className="mt-1 text-xs text-gray-400">Cancelled bookings</p>
        </div>
      </div>

      {/* Booking management */}
      <div className="mt-6 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        {/* Toolbar */}
        <div className="border-b border-gray-200 p-4 sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Search */}
            <div className="w-full lg:max-w-md">
              <label htmlFor="booking-search" className="sr-only">
                Search bookings
              </label>

              <input
                id="booking-search"
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search by booking ID, guest or property..."
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
              />
            </div>

            {/* Status filter */}
            <div className="w-full sm:w-auto">
              <label htmlFor="booking-status" className="sr-only">
                Filter by status
              </label>

              <select
                id="booking-status"
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-700 outline-none transition focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10 sm:w-44"
              >
                <option value="All">All Statuses</option>
                <option value="Confirmed">Confirmed</option>
                <option value="Pending">Pending</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>
          </div>
        </div>

        {/* Desktop table */}
        <div className="hidden overflow-x-auto md:block">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Booking
                </th>

                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Guest
                </th>

                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Property
                </th>

                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Stay
                </th>

                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Amount
                </th>

                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Status
                </th>
                <th className="px-5 py-3 text-right text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-200 bg-white">
              {filteredBookings.map((booking) => (
                <tr key={booking.id} className="transition hover:bg-gray-50">
                  <td className="whitespace-nowrap px-5 py-4">
                    <Link
                      to={`/admin/bookings/${booking.id}`}
                      className="text-sm font-semibold text-gray-900 transition hover:text-blue-600"
                    >
                      {booking.id}
                    </Link>

                    <p className="mt-1 text-xs text-gray-400">{booking.type}</p>
                  </td>

                  <td className="whitespace-nowrap px-5 py-4">
                    <p className="text-sm font-medium text-gray-900">
                      {booking.guest}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="max-w-52 truncate text-sm text-gray-700">
                      {booking.property}
                    </p>
                  </td>

                  <td className="whitespace-nowrap px-5 py-4">
                    <p className="text-sm text-gray-700">{booking.checkIn}</p>

                    <p className="mt-1 text-xs text-gray-400">
                      to {booking.checkOut}
                    </p>
                  </td>

                  <td className="whitespace-nowrap px-5 py-4">
                    <p className="text-sm font-semibold text-gray-900">
                      ₹{booking.amount.toLocaleString("en-IN")}
                    </p>
                  </td>

                  <td className="whitespace-nowrap px-5 py-4">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${
                        statusStyles[booking.status]
                      }`}
                    >
                      {booking.status}
                    </span>
                  </td>

                  <td className="whitespace-nowrap px-5 py-4 text-right">
                    <Link
                      to={`/admin/bookings/${booking.id}`}
                      className="text-sm font-medium text-gray-600 transition hover:text-gray-900"
                    >
                      View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile cards */}
        <div className="divide-y divide-gray-200 md:hidden">
          {filteredBookings.map((booking) => (
            <div key={booking.id} className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <Link
                    to={`/admin/bookings/${booking.id}`}
                    className="text-sm font-semibold text-gray-900 transition hover:text-blue-600"
                  >
                    {booking.id}
                  </Link>

                  <p className="mt-1 text-xs text-gray-400">{booking.type}</p>
                </div>

                <span
                  className={`inline-flex shrink-0 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${
                    statusStyles[booking.status]
                  }`}
                >
                  {booking.status}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
                <div>
                  <p className="text-xs text-gray-400">Guest</p>

                  <p className="mt-1 font-medium text-gray-900">
                    {booking.guest}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-400">Property</p>

                  <p className="mt-1 font-medium text-gray-900">
                    {booking.property}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-400">Check-in</p>

                  <p className="mt-1 text-gray-700">{booking.checkIn}</p>
                </div>

                <div>
                  <p className="text-xs text-gray-400">Check-out</p>

                  <p className="mt-1 text-gray-700">{booking.checkOut}</p>
                </div>

                <div>
                  <p className="text-xs text-gray-400">Amount</p>

                  <p className="mt-1 font-semibold text-gray-900">
                    ₹{booking.amount.toLocaleString("en-IN")}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty state */}
        {filteredBookings.length === 0 && (
          <div className="px-5 py-12 text-center">
            <p className="text-sm font-medium text-gray-900">
              No bookings found
            </p>

            <p className="mt-1 text-sm text-gray-500">
              Try changing your search or status filter.
            </p>
          </div>
        )}

        {/* Result count */}
        <div className="border-t border-gray-200 bg-gray-50 px-5 py-3">
          <p className="text-xs text-gray-500">
            Showing{" "}
            <span className="font-medium text-gray-700">
              {filteredBookings.length}
            </span>{" "}
            of{" "}
            <span className="font-medium text-gray-700">{totalBookings}</span>{" "}
            bookings
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminBookings;
