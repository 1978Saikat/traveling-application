import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaXTwitter,
  FaLocationDot,
  FaPhone,
  FaEnvelope,
  FaPaperPlane,
} from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="mt-0.5 bg-slate-900 text-white">
      {/* Newsletter */}
      <div className="border-b border-slate-700">
        <div
          className="
            mx-auto
            flex
            max-w-7xl
            flex-col
            items-center
            justify-between
            gap-8
            px-6
            py-14
            lg:flex-row
          "
        >
          <div>
            <h2 className="text-3xl font-bold">Get Travel Inspiration</h2>

            <p className="mt-3 max-w-xl text-slate-300">
              Subscribe to receive exclusive travel deals, destination guides,
              and special offers directly in your inbox.
            </p>
          </div>

          <form
            className="
              flex
              w-full
              max-w-xl
              overflow-hidden
              rounded-full
              bg-white
            "
          >
            <input
              type="email"
              placeholder="Enter your email"
              className="
                flex-1
                px-6
                py-4
                text-slate-800
                outline-none
              "
            />

            <button
              className="
                  flex
                  items-center
                  justify-center
                  gap-2
                  bg-sky-600
                  px-5
                  md:px-8
                  font-semibold
                  transition
                  hover:bg-sky-700
                "
            >
              <FaPaperPlane className="text-lg" />

              <span className="hidden md:inline">Subscribe</span>
            </button>
          </form>
        </div>
      </div>

      {/* Main Footer */}
      <div
        className="
          mx-auto
          grid
          max-w-7xl
          gap-10
          px-6
          py-2
          lg:grid-cols-1
        "
      >
        {/* Logo */}
        <div className="lg:col-span-2">
          <Link to="/" className="text-3xl font-bold text-blue-400">
            TravelMate
          </Link>

          <p className="mt-6 leading-8 text-slate-300">
            Discover unforgettable journeys with hotels, homestays, cab services
            and curated travel experiences, all in one place.
          </p>
        </div>
      </div>
      <div
        className="
          mx-auto
          grid
          max-w-7xl
          grid-cols-1
          gap-8
          px-6
          py-2
          sm:grid-cols-3
        "
      >
        {/* Company */}
        <div>
          <h3 className="mb-5 text-lg font-semibold">Company</h3>

          <ul className="space-y-3 text-slate-300">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/traveler-stories">Traveler Stories</Link>
            </li>
            <li>
              <Link to="#">About Us</Link>
            </li>
            <li>
              <Link to="#">Contact Us</Link>
            </li>
          </ul>
        </div>

        {/* Explore */}
        <div>
          <h3 className="mb-5 text-lg font-semibold">Explore</h3>

          <ul className="space-y-3 text-slate-300">
            <li>
              <Link to="#">Hotels</Link>
            </li>
            <li>
              <Link to="#">Homestays</Link>
            </li>
            <li>
              <Link to="#">Cab Services</Link>
            </li>
            <li>
              <Link to="#">Food Packages</Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-5 text-lg font-semibold">Contact</h3>

          <ul className="space-y-4 text-slate-300">
            <li className="flex items-start gap-3">
              <FaLocationDot className="mt-1 text-blue-400" />
              Kolkata, West Bengal, India
            </li>

            <li className="flex items-center gap-3">
              <FaPhone className="text-blue-400" />
              +91 98765 43210
            </li>

            <li className="flex items-center gap-3">
              <FaEnvelope className="text-blue-400" />
              support@travelmate.com
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-slate-700">
        <div
          className="
            mx-auto
            flex
            max-w-7xl
            flex-col
            items-center
            justify-between
            gap-6
            px-6
            py-6
            md:flex-row
          "
        >
          <p className="text-sm text-slate-400">
            © 2026 TravelMate. All Rights Reserved.
          </p>

          <div className="flex gap-4">
            <a
              href="#"
              className="rounded-full bg-slate-800 p-3 transition hover:bg-sky-700"
            >
              <FaFacebookF />
            </a>

            <a
              href="#"
              className="rounded-full bg-slate-800 p-3 transition hover:bg-pink-600"
            >
              <FaInstagram />
            </a>

            <a
              href="#"
              className="rounded-full bg-slate-800 p-3 transition hover:bg-slate-600"
            >
              <FaXTwitter />
            </a>

            <a
              href="#"
              className="rounded-full bg-slate-800 p-3 transition hover:bg-red-600"
            >
              <FaYoutube />
            </a>

            <a
              href="#"
              className="rounded-full bg-slate-800 p-3 transition hover:bg-sky-700"
            >
              <FaLinkedinIn />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
