import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash, FaLock, FaUser } from "react-icons/fa";

import SEO from "@/components/seo/SEO";
import StructuredData from "@/components/seo/StructuredData";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");

    // User Login
    if (userId === "user" && password === "user") {
      localStorage.setItem(
        "travelmateAuth",
        JSON.stringify({
          role: "user",
          name: "User",
          userId: "user",
        }),
      );

      window.dispatchEvent(new Event("travelmateAuthChange"));

      if (location.state?.from === "/booking") {
        navigate("/booking", {
          state: location.state.bookingState,
        });
      } else {
        navigate("/dashboard");
      }
      return;
    }

    // Admin Login
    if (userId === "admin" && password === "admin") {
      localStorage.setItem(
        "travelmateAuth",
        JSON.stringify({
          role: "admin",
          name: "Admin User",
          userId: "admin",
        }),
      );

      window.dispatchEvent(new Event("travelmateAuthChange"));

      navigate("/admin");
      return;
    }

    setError("Invalid User ID or Password.");
  };

  return (
    <>
      <SEO
        title="Login | TravelMate"
        description="Login to your TravelMate account to manage your bookings and travel plans."
        keywords={[
          "TravelMate Login",
          "Travel Booking Login",
          "Hotel Booking Login",
        ]}
        canonical="/login"
      />

      <StructuredData
        type="WebPage"
        data={{
          name: "TravelMate Login",
          description:
            "Login to your TravelMate account to manage your bookings and travel plans.",
        }}
      />

      <section className="flex min-h-[calc(100vh-64px)] items-center justify-center bg-slate-50 px-4 py-10">
        <div className="w-full max-w-md">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            {/* Header */}
            <div className="mb-8 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-sky-100 text-sky-600">
                <FaLock size={22} />
              </div>

              <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                Welcome Back
              </h1>

              <p className="mt-2 text-sm text-slate-500">
                Login to continue your journey with TravelMate.
              </p>
            </div>

            {/* Error */}
            {error && (
              <div className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                {error}
              </div>
            )}

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* User ID */}
              <div>
                <label
                  htmlFor="userId"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  User ID
                </label>

                <div className="relative">
                  <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

                  <input
                    id="userId"
                    type="text"
                    value={userId}
                    onChange={(e) => setUserId(e.target.value)}
                    placeholder="Enter User ID"
                    className="w-full rounded-lg border border-slate-300 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/10"
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Password
                </label>

                <div className="relative">
                  <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter Password"
                    className="w-full rounded-lg border border-slate-300 py-3 pl-11 pr-11 text-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/10"
                    required
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-600"
                  >
                    {showPassword ? (
                      <FaEyeSlash size={16} />
                    ) : (
                      <FaEye size={16} />
                    )}
                  </button>
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full rounded-lg bg-sky-600 py-3 font-semibold text-white transition hover:bg-sky-700"
              >
                Login
              </button>
            </form>

            {/* Register */}
            <p className="mt-6 text-center text-sm text-slate-500">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="font-semibold text-sky-600 hover:text-sky-700"
              >
                Register
              </Link>
            </p>

            {/* Demo Credentials */}
            <div className="mt-6 rounded-lg bg-slate-50 p-4">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                Demo Credentials
              </p>

              <p className="text-xs text-slate-600">
                User: <span className="font-medium">user / user</span>
              </p>

              <p className="mt-1 text-xs text-slate-600">
                Admin: <span className="font-medium">admin / admin</span>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
