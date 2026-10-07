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

          {/* Temporary chart area */}
          <div className="mt-6 flex h-64 items-center justify-center rounded-lg bg-gray-50">
            <p className="text-sm text-gray-400">Booking analytics chart</p>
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

          <button
            type="button"
            className="text-sm font-medium text-gray-700 hover:text-gray-900"
          >
            View all
          </button>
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
