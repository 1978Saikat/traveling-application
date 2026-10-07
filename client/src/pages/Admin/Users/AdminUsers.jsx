import { useMemo, useState } from "react";
import {
  FaEdit,
  FaEye,
  FaSearch,
  FaTimes,
  FaUserCircle,
  FaUsers,
} from "react-icons/fa";

const initialUsers = [
  {
    id: 1,
    name: "Rahul Sharma",
    email: "rahul.sharma@example.com",
    phone: "+91 98765 43210",
    role: "Customer",
    status: "Active",
    joinedAt: "12 Aug 2026",
    bookings: 4,
  },
  {
    id: 2,
    name: "Priya Das",
    email: "priya.das@example.com",
    phone: "+91 98765 12345",
    role: "Customer",
    status: "Active",
    joinedAt: "05 Aug 2026",
    bookings: 7,
  },
  {
    id: 3,
    name: "Amit Verma",
    email: "amit.verma@example.com",
    phone: "+91 91234 56789",
    role: "Host",
    status: "Active",
    joinedAt: "28 Jul 2026",
    bookings: 2,
  },
  {
    id: 4,
    name: "Sneha Roy",
    email: "sneha.roy@example.com",
    phone: "+91 99887 66554",
    role: "Customer",
    status: "Inactive",
    joinedAt: "18 Jul 2026",
    bookings: 3,
  },
  {
    id: 5,
    name: "Arjun Mehta",
    email: "arjun.mehta@example.com",
    phone: "+91 98760 11223",
    role: "Host",
    status: "Active",
    joinedAt: "10 Jul 2026",
    bookings: 5,
  },
  {
    id: 6,
    name: "Neha Singh",
    email: "neha.singh@example.com",
    phone: "+91 97654 32109",
    role: "Customer",
    status: "Active",
    joinedAt: "02 Jul 2026",
    bookings: 6,
  },
];

const emptyUser = {
  name: "",
  email: "",
  phone: "",
  role: "Customer",
  status: "Active",
};

const AdminUsers = () => {
  const [userList, setUserList] = useState(initialUsers);

  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const [viewingUser, setViewingUser] = useState(null);
  const [editingUserId, setEditingUserId] = useState(null);
  const [showCreateForm, setShowCreateForm] = useState(false);

  const [newUser, setNewUser] = useState(emptyUser);

  const filteredUsers = useMemo(() => {
    const search = searchTerm.trim().toLowerCase();

    return userList.filter((user) => {
      const matchesSearch =
        !search ||
        user.name.toLowerCase().includes(search) ||
        user.email.toLowerCase().includes(search) ||
        user.phone.toLowerCase().includes(search);

      const matchesRole = roleFilter === "All" || user.role === roleFilter;

      const matchesStatus =
        statusFilter === "All" || user.status === statusFilter;

      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [userList, searchTerm, roleFilter, statusFilter]);

  const totalUsers = userList.length;
  const activeUsers = userList.filter(
    (user) => user.status === "Active",
  ).length;
  const hostUsers = userList.filter((user) => user.role === "Host").length;

  const resetForm = () => {
    setNewUser(emptyUser);
    setEditingUserId(null);
    setShowCreateForm(false);
  };

  const handleCreateUser = (e) => {
    e.preventDefault();

    if (!newUser.name.trim() || !newUser.email.trim()) {
      return;
    }

    const user = {
      id: Date.now(),
      name: newUser.name.trim(),
      email: newUser.email.trim(),
      phone: newUser.phone.trim(),
      role: newUser.role,
      status: newUser.status,
      joinedAt: new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      bookings: 0,
    };

    setUserList((prev) => [user, ...prev]);
    resetForm();
  };

  const handleEditUser = (user) => {
    setEditingUserId(user.id);

    setNewUser({
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
      status: user.status,
    });

    setShowCreateForm(true);
    setViewingUser(null);
  };

  const handleUpdateUser = (e) => {
    e.preventDefault();

    if (!newUser.name.trim() || !newUser.email.trim()) {
      return;
    }

    setUserList((prev) =>
      prev.map((user) =>
        user.id === editingUserId
          ? {
              ...user,
              name: newUser.name.trim(),
              email: newUser.email.trim(),
              phone: newUser.phone.trim(),
              role: newUser.role,
              status: newUser.status,
            }
          : user,
      ),
    );

    resetForm();
  };

  const clearFilters = () => {
    setSearchTerm("");
    setRoleFilter("All");
    setStatusFilter("All");
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Users</h1>

          <p className="mt-1 text-sm text-gray-500">
            Manage customers and hosts registered on the platform.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setNewUser(emptyUser);
            setEditingUserId(null);
            setShowCreateForm(true);
            setViewingUser(null);
          }}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-gray-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-gray-800"
        >
          <FaUsers className="text-sm" />
          Add User
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <p className="text-sm text-gray-500">Total Users</p>

          <div className="mt-2 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-900">{totalUsers}</h2>

            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100 text-gray-700">
              <FaUsers />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <p className="text-sm text-gray-500">Active Users</p>

          <div className="mt-2 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-900">{activeUsers}</h2>

            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-50 text-green-600">
              <FaUserCircle />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <p className="text-sm text-gray-500">Hosts</p>

          <div className="mt-2 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-900">{hostUsers}</h2>

            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
              <FaUserCircle />
            </div>
          </div>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="rounded-xl border border-gray-200 bg-white p-4">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
          <div className="relative md:col-span-2">
            <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-gray-400" />

            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by name, email or phone..."
              className="w-full rounded-lg border border-gray-300 py-2.5 pl-9 pr-4 text-sm outline-none transition focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
            />
          </div>

          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none transition focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
          >
            <option value="All">All Roles</option>
            <option value="Customer">Customer</option>
            <option value="Host">Host</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none transition focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
          >
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>

        <div className="mt-3 flex flex-col gap-2 text-sm text-gray-500 sm:flex-row sm:items-center sm:justify-between">
          <span>
            Showing{" "}
            <span className="font-semibold text-gray-900">
              {filteredUsers.length}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-gray-900">
              {userList.length}
            </span>{" "}
            users
          </span>

          {(searchTerm || roleFilter !== "All" || statusFilter !== "All") && (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-1 font-medium text-gray-700 hover:text-gray-900"
            >
              <FaTimes className="text-xs" />
              Clear filters
            </button>
          )}
        </div>
      </div>

      {/* Create / Edit Form */}
      {showCreateForm && (
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                {editingUserId ? "Edit User" : "Add User"}
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                {editingUserId
                  ? "Update the user information below."
                  : "Enter the basic user information below."}
              </p>
            </div>

            <button
              type="button"
              onClick={resetForm}
              className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-gray-900"
            >
              <FaTimes />
            </button>
          </div>

          <form
            onSubmit={editingUserId ? handleUpdateUser : handleCreateUser}
            className="grid grid-cols-1 gap-4 md:grid-cols-2"
          >
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Full Name
              </label>

              <input
                type="text"
                value={newUser.name}
                onChange={(e) =>
                  setNewUser({
                    ...newUser,
                    name: e.target.value,
                  })
                }
                placeholder="Enter full name"
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
                required
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Email
              </label>

              <input
                type="email"
                value={newUser.email}
                onChange={(e) =>
                  setNewUser({
                    ...newUser,
                    email: e.target.value,
                  })
                }
                placeholder="Enter email"
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
                required
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Phone
              </label>

              <input
                type="text"
                value={newUser.phone}
                onChange={(e) =>
                  setNewUser({
                    ...newUser,
                    phone: e.target.value,
                  })
                }
                placeholder="Enter phone number"
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Role
              </label>

              <select
                value={newUser.role}
                onChange={(e) =>
                  setNewUser({
                    ...newUser,
                    role: e.target.value,
                  })
                }
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
              >
                <option value="Customer">Customer</option>
                <option value="Host">Host</option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Status
              </label>

              <select
                value={newUser.status}
                onChange={(e) =>
                  setNewUser({
                    ...newUser,
                    status: e.target.value,
                  })
                }
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>

            <div className="flex flex-col gap-2 pt-2 sm:flex-row md:col-span-2 md:justify-end">
              <button
                type="button"
                onClick={resetForm}
                className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="rounded-lg bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-gray-800"
              >
                {editingUserId ? "Update User" : "Create User"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Desktop Table */}
      <div className="hidden overflow-hidden rounded-xl border border-gray-200 bg-white md:block">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
            <thead className="border-b border-gray-200 bg-gray-50">
              <tr>
                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  User
                </th>

                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Phone
                </th>

                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Role
                </th>

                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Status
                </th>

                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Bookings
                </th>

                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Joined
                </th>

                <th className="px-5 py-4 text-right text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredUsers.map((user) => (
                <tr key={user.id} className="transition hover:bg-gray-50">
                  <td className="px-5 py-4">
                    <div>
                      <p className="font-medium text-gray-900">{user.name}</p>

                      <p className="mt-0.5 text-sm text-gray-500">
                        {user.email}
                      </p>
                    </div>
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600">
                    {user.phone || "—"}
                  </td>

                  <td className="px-5 py-4">
                    <span className="inline-flex rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-700">
                      {user.role}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
                        user.status === "Active"
                          ? "bg-green-50 text-green-700"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {user.status}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600">
                    {user.bookings}
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600">
                    {user.joinedAt}
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setViewingUser(user)}
                        title="View user"
                        className="rounded-lg border border-gray-200 p-2 text-gray-600 transition hover:bg-gray-100 hover:text-gray-900"
                      >
                        <FaEye className="text-sm" />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleEditUser(user)}
                        title="Edit user"
                        className="rounded-lg border border-gray-200 p-2 text-gray-600 transition hover:bg-gray-100 hover:text-gray-900"
                      >
                        <FaEdit className="text-sm" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile Cards */}
      <div className="space-y-3 md:hidden">
        {filteredUsers.map((user) => (
          <div
            key={user.id}
            className="rounded-xl border border-gray-200 bg-white p-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gray-100 text-gray-500">
                  <FaUserCircle className="text-2xl" />
                </div>

                <div className="min-w-0">
                  <h3 className="truncate font-semibold text-gray-900">
                    {user.name}
                  </h3>

                  <p className="truncate text-sm text-gray-500">{user.email}</p>
                </div>
              </div>

              <span
                className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-medium ${
                  user.status === "Active"
                    ? "bg-green-50 text-green-700"
                    : "bg-gray-100 text-gray-600"
                }`}
              >
                {user.status}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <div>
                <p className="text-xs text-gray-400">Phone</p>
                <p className="mt-1 text-gray-700">{user.phone || "—"}</p>
              </div>

              <div>
                <p className="text-xs text-gray-400">Role</p>
                <p className="mt-1 text-gray-700">{user.role}</p>
              </div>

              <div>
                <p className="text-xs text-gray-400">Bookings</p>
                <p className="mt-1 text-gray-700">{user.bookings}</p>
              </div>

              <div>
                <p className="text-xs text-gray-400">Joined</p>
                <p className="mt-1 text-gray-700">{user.joinedAt}</p>
              </div>
            </div>

            <div className="mt-4 flex gap-2 border-t border-gray-100 pt-3">
              <button
                type="button"
                onClick={() => setViewingUser(user)}
                className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
              >
                <FaEye />
                View
              </button>

              <button
                type="button"
                onClick={() => handleEditUser(user)}
                className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
              >
                <FaEdit />
                Edit
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredUsers.length === 0 && (
        <div className="rounded-xl border border-dashed border-gray-300 bg-white px-6 py-12 text-center">
          <FaUsers className="mx-auto text-3xl text-gray-300" />

          <h3 className="mt-3 text-lg font-semibold text-gray-900">
            No users found
          </h3>

          <p className="mt-1 text-sm text-gray-500">
            Try changing your search or filters.
          </p>

          <button
            type="button"
            onClick={clearFilters}
            className="mt-4 rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-gray-800"
          >
            Clear Filters
          </button>
        </div>
      )}

      {/* View User Modal */}
      {viewingUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
              <div>
                <h2 className="text-lg font-semibold text-gray-900">
                  User Details
                </h2>

                <p className="mt-0.5 text-sm text-gray-500">
                  View user information
                </p>
              </div>

              <button
                type="button"
                onClick={() => setViewingUser(null)}
                className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-gray-900"
              >
                <FaTimes />
              </button>
            </div>

            <div className="space-y-4 p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-gray-500">
                  <FaUserCircle className="text-3xl" />
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900">
                    {viewingUser.name}
                  </h3>

                  <p className="text-sm text-gray-500">{viewingUser.role}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                    Email
                  </p>

                  <p className="mt-1 text-sm text-gray-700">
                    {viewingUser.email}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                    Phone
                  </p>

                  <p className="mt-1 text-sm text-gray-700">
                    {viewingUser.phone || "—"}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                    Status
                  </p>

                  <p className="mt-1 text-sm text-gray-700">
                    {viewingUser.status}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                    Joined
                  </p>

                  <p className="mt-1 text-sm text-gray-700">
                    {viewingUser.joinedAt}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                    Total Bookings
                  </p>

                  <p className="mt-1 text-sm text-gray-700">
                    {viewingUser.bookings}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2 border-t border-gray-200 px-5 py-4">
              <button
                type="button"
                onClick={() => setViewingUser(null)}
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
              >
                Close
              </button>

              <button
                type="button"
                onClick={() => handleEditUser(viewingUser)}
                className="rounded-lg bg-gray-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-gray-800"
              >
                Edit User
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminUsers;
