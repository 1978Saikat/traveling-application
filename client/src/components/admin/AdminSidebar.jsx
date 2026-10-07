import { NavLink, useNavigate } from "react-router-dom";
import {
  FaTachometerAlt,
  FaCalendarCheck,
  FaHotel,
  FaHome,
  FaBed,
  FaUtensils,
  FaCar,
  FaUsers,
  FaStar,
  FaCog,
  FaSignOutAlt,
  FaTimes,
} from "react-icons/fa";

const managementItems = [
  { label: "Dashboard", path: "/admin", icon: FaTachometerAlt },
  { label: "Bookings", path: "/admin/bookings", icon: FaCalendarCheck },
  { label: "Hotels", path: "/admin/hotels", icon: FaHotel },
  { label: "Homestays", path: "/admin/homestays", icon: FaHome },
  // { label: "Rooms", path: "/admin/rooms", icon: FaBed },
  // { label: "Food Packages", path: "/admin/food-packages", icon: FaUtensils },
  // { label: "Cab Services", path: "/admin/cab-services", icon: FaCar },
  { label: "Users", path: "/admin/users", icon: FaUsers },
  { label: "Reviews", path: "/admin/reviews", icon: FaStar },
];

const AdminSidebar = ({ isOpen, onClose }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("travelmateAuth");

    window.dispatchEvent(new Event("travelmateAuthChange"));

    onClose();

    navigate("/");
  };

  return (
    <>
      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 z-40 bg-black/40 transition-opacity duration-300 lg:hidden ${
          isOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 shrink-0 flex-col border-r border-gray-200 bg-white transition-transform duration-300 lg:static lg:z-auto lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo / Header */}
        <div className="flex h-16 items-center justify-between border-b border-gray-200 px-6">
          <div>
            <h1 className="text-lg font-bold text-gray-900">Traveling</h1>

            <p className="text-xs text-gray-500">Admin Panel</p>
          </div>

          {/* Mobile close button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close admin menu"
            className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-gray-900 lg:hidden"
          >
            <FaTimes size={18} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto p-4">
          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
            Management
          </p>

          <ul className="space-y-1">
            {managementItems.map(({ label, path, icon: Icon }) => (
              <li key={path}>
                <NavLink
                  to={path}
                  end={path === "/admin"}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition ${
                      isActive
                        ? "bg-gray-900 text-white shadow-sm"
                        : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                    }`
                  }
                >
                  <Icon className="shrink-0" size={17} />

                  <span>{label}</span>
                </NavLink>
              </li>
            ))}
          </ul>

          {/* System */}
          <div className="mt-8 border-t border-gray-200 pt-6">
            <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
              System
            </p>

            <NavLink
              to="/admin/settings"
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition ${
                  isActive
                    ? "bg-gray-900 text-white"
                    : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                }`
              }
            >
              <FaCog size={17} />

              <span>Settings</span>
            </NavLink>

            {/* Logout */}
            <button
              type="button"
              onClick={handleLogout}
              className="mt-1 flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-gray-600 transition hover:bg-gray-100 hover:text-gray-900"
            >
              <FaSignOutAlt size={17} />

              <span>Logout</span>
            </button>
          </div>
        </nav>

        {/* Footer */}
        <div className="border-t border-gray-200 px-6 py-4">
          <p className="text-xs text-gray-400">Traveling Application</p>

          <p className="mt-1 text-xs text-gray-400">Admin Panel v1.0</p>
        </div>
      </aside>
    </>
  );
};

export default AdminSidebar;
