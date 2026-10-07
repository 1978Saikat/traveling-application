import { Link, useNavigate } from "react-router-dom";
import { IoClose } from "react-icons/io5";
import { useEffect, useState } from "react";

import { navigation } from "../../constants/navigation";

export default function MobileMenu({ menuOpen, setMenuOpen }) {
  const [authUser, setAuthUser] = useState(null);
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
  }, [menuOpen]);

  const handleLogout = () => {
    localStorage.removeItem("travelmateAuth");

    setAuthUser(null);
    setMenuOpen(false);

    window.dispatchEvent(new Event("travelmateAuthChange"));

    navigate("/");
  };

  return (
    <>
      {/* Overlay */}
      <div
        onClick={() => setMenuOpen(false)}
        className={`
          fixed inset-0 z-[90]
          bg-black/50
          transition-opacity duration-300
          ${menuOpen ? "opacity-100 visible" : "opacity-0 invisible"}
        `}
      />

      {/* Drawer */}
      <aside
        className={`
          fixed
          top-0
          right-0
          z-[100]
          flex
          h-screen
          w-[320px]
          max-w-[85%]
          flex-col
          bg-white
          shadow-2xl
          transition-transform
          duration-300
          ${menuOpen ? "translate-x-0" : "translate-x-full"}
        `}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b px-6 py-5">
          <h2 className="text-2xl font-bold text-slate-900">Menu</h2>

          <button
            onClick={() => setMenuOpen(false)}
            className="rounded-lg p-2 hover:bg-slate-100"
          >
            <IoClose className="h-7 w-7" />
          </button>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          <nav className="space-y-2">
            {navigation.map((item) => (
              <Link
                key={item.id}
                to={item.path}
                onClick={() => setMenuOpen(false)}
                className="
                  block
                  rounded-xl
                  px-4
                  py-3
                  text-lg
                  font-medium
                  text-slate-700
                  transition
                  hover:bg-sky-50
                  hover:text-sky-600
                "
              >
                {item.name}
              </Link>
            ))}

            {/* Dashboard - Logged In Users Only */}
            {authUser && (
              <Link
                to="/dashboard"
                onClick={() => setMenuOpen(false)}
                className="
                  block
                  rounded-xl
                  px-4
                  py-3
                  text-lg
                  font-medium
                  text-slate-700
                  transition
                  hover:bg-sky-50
                  hover:text-sky-600
                "
              >
                Dashboard
              </Link>
            )}
          </nav>
        </div>

        {/* Authentication Buttons */}
        <div className="border-t p-6 lg:hidden">
          {!authUser ? (
            <>
              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
                className="
                  mb-3
                  block
                  rounded-xl
                  border
                  border-sky-600
                  py-3
                  text-center
                  font-semibold
                  text-sky-600
                "
              >
                Login
              </Link>

              <Link
                to="/register"
                onClick={() => setMenuOpen(false)}
                className="
                  block
                  rounded-xl
                  bg-sky-600
                  py-3
                  text-center
                  font-semibold
                  text-white
                "
              >
                Register
              </Link>
            </>
          ) : (
            <button
              type="button"
              onClick={handleLogout}
              className="
                block
                w-full
                rounded-xl
                bg-red-500
                py-3
                text-center
                font-semibold
                text-white
                transition
                hover:bg-red-600
              "
            >
              Logout
            </button>
          )}
        </div>
      </aside>
    </>
  );
}
