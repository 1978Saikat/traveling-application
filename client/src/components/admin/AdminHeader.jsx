import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaBars, FaBell, FaSignOutAlt, FaUserCircle } from "react-icons/fa";

const AdminHeader = ({ onMenuClick }) => {
  const navigate = useNavigate();

  const [authUser, setAuthUser] = useState(null);
  const [showNotifications, setShowNotifications] = useState(false);

  useEffect(() => {
    const loadAuthUser = () => {
      const storedAuth = localStorage.getItem("travelmateAuth");

      if (storedAuth) {
        try {
          const parsedAuth = JSON.parse(storedAuth);
          setAuthUser(parsedAuth);
        } catch {
          localStorage.removeItem("travelmateAuth");
          setAuthUser(null);
        }
      } else {
        setAuthUser(null);
      }
    };

    loadAuthUser();

    window.addEventListener("travelmateAuthChange", loadAuthUser);

    return () => {
      window.removeEventListener("travelmateAuthChange", loadAuthUser);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("travelmateAuth");

    setAuthUser(null);
    setShowNotifications(false);

    window.dispatchEvent(new Event("travelmateAuthChange"));

    navigate("/");
  };

  const notifications = [
    {
      id: 1,
      title: "New Booking",
      message: "A new hotel booking has been received.",
      time: "10 min ago",
    },
    {
      id: 2,
      title: "New Review",
      message: "A customer has submitted a new review.",
      time: "1 hour ago",
    },
    {
      id: 3,
      title: "TravelMate Update",
      message: "New destinations are now available.",
      time: "Yesterday",
    },
  ];

  return (
    <header className="flex h-16 items-center justify-between border-b border-gray-200 bg-white px-4 sm:px-6">
      {/* Left Side */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open admin menu"
          className="rounded-lg p-2 text-gray-600 transition hover:bg-gray-100 hover:text-gray-900 lg:hidden"
        >
          <FaBars size={20} />
        </button>

        <div>
          <p className="hidden text-xs font-medium uppercase tracking-wide text-gray-400 sm:block">
            Admin Panel
          </p>

          <h2 className="text-base font-semibold text-gray-900 sm:text-lg">
            Dashboard
          </h2>
        </div>
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-3 sm:gap-6">
        {/* Notification */}
        <div
          className="relative"
          onMouseEnter={() => setShowNotifications(true)}
          onMouseLeave={() => setShowNotifications(false)}
        >
          <button
            type="button"
            aria-label="Notifications"
            className="relative rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-gray-900"
          >
            <FaBell size={18} />

            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500" />
          </button>

          {showNotifications && (
            <div className="absolute right-0 top-full z-50 mt-0.5 w-80 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
              {/* Popup Header */}
              <div className="border-b border-slate-200 px-4 py-3">
                <h3 className="text-sm font-semibold text-slate-900">
                  Notifications
                </h3>

                <p className="mt-1 text-xs text-slate-500">
                  Your latest admin updates
                </p>
              </div>

              {/* Notification List */}
              <div className="max-h-80 overflow-y-auto">
                {notifications.map((notification) => (
                  <Link
                    key={notification.id}
                    to="/notifications"
                    onClick={() => setShowNotifications(false)}
                    className="block border-b border-slate-100 px-4 py-3 transition hover:bg-slate-50"
                  >
                    <div className="flex items-start gap-3">
                      <div className="mt-1 h-2 w-2 shrink-0 rounded-full bg-sky-500" />

                      <div className="min-w-0">
                        <p className="text-sm font-medium text-slate-800">
                          {notification.title}
                        </p>

                        <p className="mt-1 text-xs leading-5 text-slate-500">
                          {notification.message}
                        </p>

                        <p className="mt-1 text-[11px] text-slate-400">
                          {notification.time}
                        </p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>

              {/* View All */}
              <Link
                to="/notifications"
                onClick={() => setShowNotifications(false)}
                className="block border-t border-slate-200 px-4 py-3 text-center text-sm font-medium text-sky-600 transition hover:bg-sky-50"
              >
                View All Notifications
              </Link>
            </div>
          )}
        </div>

        {/* Separator */}
        <div className="hidden h-8 w-px bg-gray-200 sm:block" />

        {/* Admin User */}
        <div className="flex items-center gap-2 sm:gap-3">
          <FaUserCircle
            size={30}
            className="shrink-0 text-gray-400 sm:h-8 sm:w-8"
          />

          <div>
            <p className="text-sm font-medium text-gray-900">
              {authUser?.name || "Admin User"}
            </p>

            <p className="hidden text-xs text-gray-500 sm:block">
              {authUser?.role === "admin" ? "Administrator" : "Admin"}
            </p>
          </div>
        </div>
        
      </div>
    </header>
  );
};

export default AdminHeader;
