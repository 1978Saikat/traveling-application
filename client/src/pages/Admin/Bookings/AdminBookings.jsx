import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import adminBookings from "@/data/adminBookings";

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

const AdminBookings = () => {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    const refresh = () => setRefreshKey((value) => value + 1);
    window.addEventListener("storage", refresh);
    window.addEventListener("focus", refresh);
    return () => {
      window.removeEventListener("storage", refresh);
      window.removeEventListener("focus", refresh);
    };
  }, []);

  const bookings = useMemo(() => {
    const storedBookings = readStorage(BOOKINGS_KEY);
    const submissions = readStorage(PAYMENTS_KEY);

    const liveBookings = storedBookings.map((item) => {
      const payment = submissions.find((entry) => entry.bookingId === item.id);
      return {
        id: item.id,
        guest: item.guestName || item.guest || "Customer",
        property: payment?.propertyName || item.propertyName || item.property || `${item.propertyType || "Property"} booking`,
        type: item.propertyType === "homestay" ? "Homestay" : item.propertyType === "hotel" ? "Hotel" : item.propertyType || "Booking",
        checkIn: formatDate(item.checkIn || item.checkInDate),
        checkOut: formatDate(item.checkOut || item.checkOutDate),
        amount: Number(item.totalAmount ?? item.amount ?? payment?.amount ?? 0),
        status: item.bookingStatus || item.status || "Payment Pending",
        paymentStatus: item.paymentStatus || "Not Submitted",
      };
    });

    // Keep the existing static demo bookings visible alongside real local bookings.
    const liveIds = new Set(liveBookings.map((item) => item.id));
    return [...liveBookings, ...adminBookings.filter((item) => !liveIds.has(item.id))];
  }, [refreshKey]);

  const filteredBookings = useMemo(() => {
    const searchValue = search.trim().toLowerCase();
    return bookings.filter((booking) => {
      const matchesSearch =
        !searchValue ||
        String(booking.id).toLowerCase().includes(searchValue) ||
        String(booking.guest || "").toLowerCase().includes(searchValue) ||
        String(booking.property || "").toLowerCase().includes(searchValue);
      const matchesStatus = statusFilter === "All" || booking.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [bookings, search, statusFilter]);

  const totalBookings = bookings.length;
  const confirmedBookings = bookings.filter((booking) => booking.status === "Confirmed").length;
  const pendingBookings = bookings.filter((booking) => ["Pending", "Payment Pending", "Payment Verification Pending"].includes(booking.status)).length;
  const cancelledBookings = bookings.filter((booking) => ["Cancelled", "Payment Rejected"].includes(booking.status)).length;

  return (
    <div>
      <div>
        <p className="text-sm text-gray-500">Management</p>
        <h1 className="mt-1 text-2xl font-bold text-gray-900">Bookings</h1>
        <p className="mt-1 text-sm text-gray-500">Manage and monitor all customer bookings.</p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"><p className="text-sm text-gray-500">Total Bookings</p><p className="mt-2 text-2xl font-bold text-gray-900">{totalBookings}</p><p className="mt-1 text-xs text-gray-400">All bookings</p></div>
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"><p className="text-sm text-gray-500">Confirmed</p><p className="mt-2 text-2xl font-bold text-green-600">{confirmedBookings}</p><p className="mt-1 text-xs text-gray-400">Active bookings</p></div>
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"><p className="text-sm text-gray-500">Pending</p><p className="mt-2 text-2xl font-bold text-yellow-600">{pendingBookings}</p><p className="mt-1 text-xs text-gray-400">Awaiting confirmation</p></div>
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"><p className="text-sm text-gray-500">Cancelled / Rejected</p><p className="mt-2 text-2xl font-bold text-red-600">{cancelledBookings}</p><p className="mt-1 text-xs text-gray-400">Cancelled or rejected bookings</p></div>
      </div>

      <div className="mt-6 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-200 p-4 sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="w-full lg:max-w-md">
              <label htmlFor="booking-search" className="sr-only">Search bookings</label>
              <input id="booking-search" type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search by booking ID, guest or property..." className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10" />
            </div>
            <div className="w-full sm:w-auto">
              <label htmlFor="booking-status" className="sr-only">Filter by status</label>
              <select id="booking-status" value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-700 outline-none transition focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10 sm:w-56">
                <option value="All">All Statuses</option>
                <option value="Confirmed">Confirmed</option>
                <option value="Payment Verification Pending">Payment Verification Pending</option>
                <option value="Payment Pending">Payment Pending</option>
                <option value="Payment Rejected">Payment Rejected</option>
                <option value="Pending">Pending (Demo)</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>
          </div>
        </div>

        <div className="hidden overflow-x-auto md:block">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50"><tr>
              {['Booking', 'Guest', 'Property', 'Stay', 'Amount', 'Status'].map((heading) => <th key={heading} className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">{heading}</th>)}
              <th className="px-5 py-3 text-right text-xs font-semibold uppercase tracking-wider text-gray-500">Actions</th>
            </tr></thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              {filteredBookings.map((booking) => (
                <tr key={booking.id} className="transition hover:bg-gray-50">
                  <td className="whitespace-nowrap px-5 py-4"><Link to={`/admin/bookings/${booking.id}`} className="text-sm font-semibold text-gray-900 transition hover:text-blue-600">{booking.id}</Link><p className="mt-1 text-xs text-gray-400">{booking.type}</p></td>
                  <td className="whitespace-nowrap px-5 py-4"><p className="text-sm font-medium text-gray-900">{booking.guest}</p></td>
                  <td className="px-5 py-4"><p className="max-w-52 truncate text-sm text-gray-700">{booking.property}</p></td>
                  <td className="whitespace-nowrap px-5 py-4"><p className="text-sm text-gray-700">{booking.checkIn}</p><p className="mt-1 text-xs text-gray-400">to {booking.checkOut}</p></td>
                  <td className="whitespace-nowrap px-5 py-4"><p className="text-sm font-semibold text-gray-900">₹{Number(booking.amount || 0).toLocaleString("en-IN")}</p></td>
                  <td className="whitespace-nowrap px-5 py-4"><span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${statusStyles[booking.status] || "bg-gray-100 text-gray-600 ring-gray-500/20"}`}>{booking.status}</span></td>
                  <td className="whitespace-nowrap px-5 py-4 text-right"><Link to={`/admin/bookings/${booking.id}`} className="text-sm font-medium text-gray-600 transition hover:text-gray-900">View</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="divide-y divide-gray-200 md:hidden">
          {filteredBookings.map((booking) => (
            <div key={booking.id} className="p-4">
              <div className="flex items-start justify-between gap-3"><div><Link to={`/admin/bookings/${booking.id}`} className="text-sm font-semibold text-gray-900 transition hover:text-blue-600">{booking.id}</Link><p className="mt-1 text-xs text-gray-400">{booking.type}</p></div><span className={`inline-flex shrink-0 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${statusStyles[booking.status] || "bg-gray-100 text-gray-600 ring-gray-500/20"}`}>{booking.status}</span></div>
              <div className="mt-4 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
                <div><p className="text-xs text-gray-400">Guest</p><p className="mt-1 font-medium text-gray-900">{booking.guest}</p></div>
                <div><p className="text-xs text-gray-400">Property</p><p className="mt-1 font-medium text-gray-900">{booking.property}</p></div>
                <div><p className="text-xs text-gray-400">Check-in</p><p className="mt-1 text-gray-700">{booking.checkIn}</p></div>
                <div><p className="text-xs text-gray-400">Check-out</p><p className="mt-1 text-gray-700">{booking.checkOut}</p></div>
                <div><p className="text-xs text-gray-400">Amount</p><p className="mt-1 font-semibold text-gray-900">₹{Number(booking.amount || 0).toLocaleString("en-IN")}</p></div>
              </div>
              <Link to={`/admin/bookings/${booking.id}`} className="mt-4 inline-flex text-sm font-medium text-gray-600 hover:text-gray-900">View booking</Link>
            </div>
          ))}
        </div>

        {filteredBookings.length === 0 && <div className="px-5 py-12 text-center"><p className="text-sm font-medium text-gray-900">No bookings found</p><p className="mt-1 text-sm text-gray-500">Try changing your search or status filter.</p></div>}
        <div className="border-t border-gray-200 bg-gray-50 px-5 py-3"><p className="text-xs text-gray-500">Showing <span className="font-medium text-gray-700">{filteredBookings.length}</span> of <span className="font-medium text-gray-700">{totalBookings}</span> bookings</p></div>
      </div>
    </div>
  );
};

export default AdminBookings;
