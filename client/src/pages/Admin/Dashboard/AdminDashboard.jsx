import { Link } from "react-router-dom";

const stats = [
  {
    label: "Total Bookings",
    value: "248",
    change: "+12.5%",
  },
  {
    label: "Total Revenue",
    value: "₹12.48L",
    change: "+8.2%",
  },
  {
    label: "Active Users",
    value: "1,284",
    change: "+6.4%",
  },
  {
    label: "Properties",
    value: "86",
    change: "+4.1%",
  },
];

const recentBookings = [
  {
    id: "#BK-1024",
    guest: "Rahul Sharma",
    property: "The Himalayan Retreat",
    date: "24 Sep 2026",
    amount: "₹8,499",
    status: "Confirmed",
  },
  {
    id: "#BK-1023",
    guest: "Priya Das",
    property: "Himalayan Family Homestay",
    date: "23 Sep 2026",
    amount: "₹5,798",
    status: "Pending",
  },
  {
    id: "#BK-1022",
    guest: "Amit Roy",
    property: "Royal Palace Hotel",
    date: "22 Sep 2026",
    amount: "₹17,998",
    status: "Confirmed",
  },
  {
    id: "#BK-1021",
    guest: "Sneha Kapoor",
    property: "Green Valley Homestay",
    date: "21 Sep 2026",
    amount: "₹7,797",
    status: "Cancelled",
  },
];

const bookingAnalytics = [
  { month: "Jan", bookings: 42 },
  { month: "Feb", bookings: 56 },
  { month: "Mar", bookings: 48 },
  { month: "Apr", bookings: 71 },
  { month: "May", bookings: 65 },
  { month: "Jun", bookings: 84 },
  { month: "Jul", bookings: 92 },
  { month: "Aug", bookings: 78 },
  { month: "Sep", bookings: 96 },
  { month: "Oct", bookings: 88 },
  { month: "Nov", bookings: 105 },
  { month: "Dec", bookings: 118 },
];

const AdminDashboard = () => {
  return (
    <div className="space-y-6">
      {/* Page heading */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>

        <p className="mt-1 text-sm text-gray-500">
          Overview of your travel platform.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-gray-200 bg-white p-5"
          >
            <p className="text-sm font-medium text-gray-500">{stat.label}</p>

            <div className="mt-3 flex items-end justify-between gap-3">
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>

              <span className="text-sm font-medium text-green-600">
                {stat.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Dashboard content */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Booking overview */}
        <div className="rounded-xl border border-gray-200 bg-white p-5 xl:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                Booking Overview
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Booking activity for the current period.
              </p>
            </div>

            <select
              className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-600 outline-none"
              defaultValue="30"
            >
              <option value="7">Last 7 days</option>
              <option value="30">Last 30 days</option>
              <option value="90">Last 90 days</option>
            </select>
          </div>

          {/* Booking analytics chart */}
          <div className="mt-6 rounded-lg bg-gray-50 p-4">
            <div className="relative h-56">
              {/* Horizontal grid lines */}
              <div className="absolute inset-0 flex flex-col justify-between">
                {[120, 90, 60, 30, 0].map((value) => (
                  <div key={value} className="flex items-center">
                    <span className="w-8 text-right text-[10px] text-gray-400">
                      {value}
                    </span>

                    <div className="ml-3 h-px flex-1 bg-gray-200" />
                  </div>
                ))}
              </div>

              {/* Chart */}
              <div className="absolute inset-0 pl-11">
                <svg
                  viewBox="0 0 1000 220"
                  preserveAspectRatio="none"
                  className="h-full w-full"
                >
                  {/* Area */}
                  <path
                    d="
            M 0 143
            L 91 117
            L 182 132
            L 273 90
            L 364 103
            L 455 66
            L 546 51
            L 637 80
            L 728 44
            L 819 58
            L 910 27
            L 1000 4
            L 1000 220
            L 0 220
            Z
          "
                    fill="rgb(14 165 233 / 0.08)"
                  />

                  {/* Line */}
                  <path
                    d="
            M 0 143
            L 91 117
            L 182 132
            L 273 90
            L 364 103
            L 455 66
            L 546 51
            L 637 80
            L 728 44
            L 819 58
            L 910 27
            L 1000 4
          "
                    fill="none"
                    stroke="rgb(14 165 233)"
                    strokeWidth="3"
                    vectorEffect="non-scaling-stroke"
                  />

                  {/* Data points */}
                  {[
                    [0, 143],
                    [91, 117],
                    [182, 132],
                    [273, 90],
                    [364, 103],
                    [455, 66],
                    [546, 51],
                    [637, 80],
                    [728, 44],
                    [819, 58],
                    [910, 27],
                    [1000, 4],
                  ].map(([cx, cy], index) => (
                    <circle
                      key={index}
                      cx={cx}
                      cy={cy}
                      r="5"
                      fill="white"
                      stroke="rgb(14 165 233)"
                      strokeWidth="3"
                      vectorEffect="non-scaling-stroke"
                    />
                  ))}
                </svg>
              </div>
            </div>

            {/* Month labels */}
            <div className="ml-11 mt-2 grid grid-cols-12">
              {bookingAnalytics.map((item) => (
                <span
                  key={item.month}
                  className="text-center text-[10px] text-gray-400"
                >
                  {item.month}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Booking status */}
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <h2 className="text-lg font-semibold text-gray-900">
            Booking Status
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Current booking distribution.
          </p>

          <div className="mt-6 space-y-5">
            <div>
              <div className="mb-2 flex justify-between text-sm">
                <span className="text-gray-600">Confirmed</span>
                <span className="font-medium text-gray-900">68%</span>
              </div>

              <div className="h-2 rounded-full bg-gray-100">
                <div className="h-2 w-[68%] rounded-full bg-green-500" />
              </div>
            </div>

            <div>
              <div className="mb-2 flex justify-between text-sm">
                <span className="text-gray-600">Pending</span>
                <span className="font-medium text-gray-900">20%</span>
              </div>

              <div className="h-2 rounded-full bg-gray-100">
                <div className="h-2 w-[20%] rounded-full bg-yellow-500" />
              </div>
            </div>

            <div>
              <div className="mb-2 flex justify-between text-sm">
                <span className="text-gray-600">Cancelled</span>
                <span className="font-medium text-gray-900">12%</span>
              </div>

              <div className="h-2 rounded-full bg-gray-100">
                <div className="h-2 w-[12%] rounded-full bg-red-500" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent bookings */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              Recent Bookings
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Latest booking activity.
            </p>
          </div>

          <Link
            to="/admin/bookings"
            className="text-sm font-medium text-blue-600 hover:text-blue-700"
          >
            View All
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full text-left">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Booking
                </th>
                <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Guest
                </th>
                <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Property
                </th>
                <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Date
                </th>
                <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Amount
                </th>
                <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Status
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {recentBookings.map((booking) => (
                <tr key={booking.id}>
                  <td className="whitespace-nowrap px-5 py-4 text-sm font-medium text-gray-900">
                    {booking.id}
                  </td>

                  <td className="whitespace-nowrap px-5 py-4 text-sm text-gray-600">
                    {booking.guest}
                  </td>

                  <td className="whitespace-nowrap px-5 py-4 text-sm text-gray-600">
                    {booking.property}
                  </td>

                  <td className="whitespace-nowrap px-5 py-4 text-sm text-gray-600">
                    {booking.date}
                  </td>

                  <td className="whitespace-nowrap px-5 py-4 text-sm font-medium text-gray-900">
                    {booking.amount}
                  </td>

                  <td className="whitespace-nowrap px-5 py-4">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                        booking.status === "Confirmed"
                          ? "bg-green-50 text-green-700"
                          : booking.status === "Pending"
                            ? "bg-yellow-50 text-yellow-700"
                            : "bg-red-50 text-red-700"
                      }`}
                    >
                      {booking.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
