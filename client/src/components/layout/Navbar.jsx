import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaBell, FaUserCircle } from "react-icons/fa";
import { HiOutlineMenuAlt3 } from "react-icons/hi";

import Container from "../common/Container";
import Logo from "../common/Logo";
import MobileMenu from "./MobileMenu";

import { navigation } from "../../constants/navigation";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [authUser, setAuthUser] = useState(null);
  const [showNotifications, setShowNotifications] = useState(false);
  const navigate = useNavigate();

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

  useEffect(() => {
    loadAuthUser();

    const handleAuthChange = () => {
      loadAuthUser();
    };

    window.addEventListener("travelmateAuthChange", handleAuthChange);

    return () => {
      window.removeEventListener("travelmateAuthChange", handleAuthChange);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "auto";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [menuOpen]);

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
      title: "Booking Confirmed",
      message: "Your hotel booking has been confirmed.",
      time: "10 min ago",
    },
    {
      id: 2,
      title: "Special Offer",
      message: "Get up to 20% off on selected stays.",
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
    <>
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <Container>
          <div className="flex h-16 items-center justify-between">
            <Logo />

            {/* Desktop Navigation */}
            <nav className="hidden items-center gap-8 lg:flex">
              {navigation.map((item) => (
                <Link
                  key={item.id}
                  to={item.path}
                  className="font-medium text-gray-700 transition hover:text-sky-600"
                >
                  {item.name}
                </Link>
              ))}

              {/* Dashboard - Logged In Users Only */}
              {authUser && (
                <Link
                  to="/dashboard"
                  className="font-medium text-gray-700 transition hover:text-sky-600"
                >
                  Dashboard
                </Link>
              )}
            </nav>

            {/* Desktop Right Side */}
            <div className="hidden items-center gap-3 lg:flex">
              {!authUser ? (
                <>
                  <Link
                    to="/login"
                    className="rounded-lg border border-sky-600 px-5 py-2 font-medium text-sky-600 transition hover:bg-sky-50"
                  >
                    Login
                  </Link>

                  <Link
                    to="/register"
                    className="rounded-lg bg-sky-600 px-5 py-2 font-medium text-white transition hover:bg-sky-700"
                  >
                    Register
                  </Link>
                </>
              ) : (
                <>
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
                      <FaBell size={19} />

                      <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500" />
                    </button>

                    {showNotifications && (
                      <div className="absolute right-0 top-full z-50 mt-0.5 w-80 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
                        <div className="border-b border-slate-200 px-4 py-3">
                          <h3 className="text-sm font-semibold text-slate-900">
                            Notifications
                          </h3>

                          <p className="mt-1 text-xs text-slate-500">
                            Your latest updates
                          </p>
                        </div>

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

                  <div className="mx-2 h-8 w-px bg-gray-200" />

                  {/* User */}
                  <div className="flex items-center gap-2">
                    <FaUserCircle size={30} className="text-gray-400" />

                    <span className="text-sm font-medium text-gray-800">
                      {authUser.name}
                    </span>
                  </div>

                  <div className="mx-1 h-8 w-px bg-gray-200" />

                  {/* Logout */}
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="rounded-lg border border-red-500 px-4 py-2 font-medium text-red-500 transition hover:bg-red-50"
                  >
                    Logout
                  </button>
                </>
              )}
            </div>

            {/* Mobile Right Side */}
            <div className="flex items-center gap-1 lg:hidden">
              {authUser && (
                <>
                  {/* Mobile User */}
                  <div className="flex items-center gap-1.5">
                    <FaUserCircle size={26} className="text-gray-400" />

                    <span className="max-w-20 truncate text-xs font-medium text-gray-800 sm:max-w-none sm:text-sm">
                      {authUser.name}
                    </span>
                  </div>

                  {/* Mobile Notification */}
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
                      <div className="absolute right-0 top-full z-50 mt-2 w-[calc(100vw-32px)] max-w-80 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
                        <div className="border-b border-slate-200 px-4 py-3">
                          <h3 className="text-sm font-semibold text-slate-900">
                            Notifications
                          </h3>

                          <p className="mt-1 text-xs text-slate-500">
                            Your latest updates
                          </p>
                        </div>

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
                </>
              )}

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMenuOpen(true)}
                className="rounded-lg p-2 text-slate-700 transition hover:bg-slate-100"
                aria-label="Open menu"
              >
                <HiOutlineMenuAlt3 className="h-7 w-7" />
              </button>
            </div>
          </div>
        </Container>
      </header>

      <MobileMenu menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
    </>
  );
}
