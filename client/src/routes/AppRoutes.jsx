import { Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

/* ==========================================================
   Main Pages
========================================================== */

import Home from "../pages/Home/Home";
import About from "../pages/About/About";
import Contact from "../pages/Contact/Contact";

import PrivacyPolicy from "../pages/PrivacyPolicy/PrivacyPolicy";
import TermsAndConditions from "../pages/TermsAndConditions/TermsAndConditions";
import RefundPolicy from "../pages/RefundPolicy/RefundPolicy";

import Faq from "../pages/FAQ/Faq";

/* ==========================================================
   Authentication
========================================================== */

import Login from "../pages/Login/Login";
import Register from "../pages/Register/Register";

/* ==========================================================
   Search & Accommodation
========================================================== */

import Search from "../pages/Search/Search";
// import HotelDetails from "@/pages/HotelDetails/HotelDetails";

import DestinationDetails from "@/pages/DestinationDetails/DestinationDetails";

/* ==========================================================
   Accommodation Listing Pages
========================================================== */

import Hotels from "@/pages/Hotels/Hotels";
import HotelDetails from "@/pages/HotelDetails/HotelDetails";

import Homestays from "@/pages/Homestays/Homestays";
import HomestayDetails from "@/pages/HomestayDetails/HomestayDetails";

/* ==========================================================
   Add-on Services
========================================================== */

import CabServices from "@/pages/CabServices/CabServices";
import FoodPackages from "@/pages/FoodPackages/FoodPackages";

/* ==========================================================
   Traveler Stories
========================================================== */

import TravelerStories from "@/pages/TravelerStories/TravelerStories";
import StoryDetails from "@/pages/TravelerStories/StoryDetails";

/* ==========================================================
   Booking
========================================================== */

import Booking from "@/pages/Booking/Booking";

/* ==========================================================
   Dashboard & Admin
========================================================== */

import Dashboard from "@/pages/Dashboard/Dashboard";
import Admin from "@/pages/Admin/Admin";

/* ==========================================================
   Notifications Page
========================================================== */

import Notifications from "@/pages/Notifications/Notifications";

/* ==========================================================
   Error Page
========================================================== */

import NotFound from "@/pages/NotFound/NotFound";

/* ==========================================================
   Admin Page
========================================================== */
import AdminLayout from "@/layouts/AdminLayout";
import AdminDashboard from "@/pages/Admin/Dashboard/AdminDashboard";
import AdminBookings from "@/pages/Admin/Bookings/AdminBookings";
import AdminBookingDetails from "@/pages/Admin/Bookings/AdminBookingDetails";
import AdminHotels from "@/pages/Admin/Hotels/AdminHotels";
import AdminHomestays from "@/pages/Admin/Hotels/AdminHomestays";
import AdminUsers from "@/pages/Admin/Users/AdminUsers";
import AdminReviews from "@/pages/Admin/Reviews/AdminReviews";
import AdminSettings from "@/pages/admin/AdminSettings";
/* ==========================================================
   App Routes
========================================================== */

export default function AppRoutes() {
  return (
    <Routes>
      {/* ====================================================
          Main Application Layout
      ==================================================== */}

      <Route element={<MainLayout />}>
        {/* --------------------------------------------------
            Main Pages
        -------------------------------------------------- */}

        <Route path="/" element={<Home />} />

        <Route path="/about" element={<About />} />

        <Route path="/contact" element={<Contact />} />

        <Route path="/privacy-policy" element={<PrivacyPolicy />} />

        <Route path="/terms-and-conditions" element={<TermsAndConditions />} />

        <Route path="/refund-policy" element={<RefundPolicy />} />

        <Route path="/faq" element={<Faq />} />

        {/* ==================================================
            Destinations
        ================================================== */}

        <Route path="/destinations/:slug" element={<DestinationDetails />} />

        {/* ==================================================
            Accommodation
        ================================================== */}

        <Route path="/hotels" element={<Hotels />} />
        <Route path="/hotels/:slug" element={<HotelDetails />} />

        <Route path="/homestays" element={<Homestays />} />
        <Route path="/homestays/:slug" element={<HomestayDetails />} />

        <Route path="/search" element={<Search />} />

        {/* ==================================================
            Add-on Services
        ================================================== */}

        <Route path="/cab-services" element={<CabServices />} />

        <Route path="/food-packages" element={<FoodPackages />} />

        {/* ==================================================
            Traveler Stories
        ================================================== */}

        <Route path="/traveler-stories" element={<TravelerStories />} />

        <Route path="/traveler-stories/:id" element={<StoryDetails />} />

        {/* ==================================================
            Booking
        ================================================== */}

        <Route path="/booking" element={<Booking />} />

        {/* ==================================================
            Authentication
        ================================================== */}

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        {/* ==================================================
            User Dashboard
        ================================================== */}
        <Route path="/notifications" element={<Notifications />} />
        
        <Route path="/dashboard" element={<Dashboard />} />

        {/* ==================================================
            Admin
        ================================================== */}

        {/* <Route path="/admin" element={<Admin />} /> */}

        <Route element={<AdminLayout />}>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/bookings" element={<AdminBookings />} />
          <Route
            path="/admin/bookings/:bookingId"
            element={<AdminBookingDetails />}
          />
          <Route path="/admin/hotels" element={<AdminHotels />} />
          <Route path="/admin/homestays" element={<AdminHomestays />} />
          <Route path="/admin/users" element={<AdminUsers />} />
          <Route path="/admin/reviews" element={<AdminReviews />} />
          <Route path="/admin/settings" element={<AdminSettings />} />
        </Route>

        {/* ==================================================
            404
        ================================================== */}

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
