import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { HiOutlineMenuAlt3 } from "react-icons/hi";

import Container from "../common/Container";
import Logo from "../common/Logo";
import MobileMenu from "./MobileMenu";

import { navigation } from "../../constants/navigation";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Prevent body scrolling when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "auto";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [menuOpen]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <Container>
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <Logo />

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {navigation.map((item) => (
                <Link
                  key={item.id}
                  to={item.path}
                  className="font-medium text-gray-700 transition hover:text-sky-600"
                >
                  {item.name}
                </Link>
              ))}
            </nav>

            {/* Desktop Buttons */}
            <div className="hidden lg:flex items-center gap-3">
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
            </div>

            {/* Hamburger */}
            <button
              onClick={() => setMenuOpen(true)}
              className="rounded-lg p-2 text-slate-700 transition hover:bg-slate-100 md:ml-3 lg:hidden"
            >
              <HiOutlineMenuAlt3 className="h-7 w-7" />
            </button>
          </div>
        </Container>
      </header>

      <MobileMenu menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
    </>
  );
}
