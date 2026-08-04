import { Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";


import Home from "../pages/Home/Home";
import About from "../pages/About/About";
import PrivacyPolicy from "../pages/PrivacyPolicy/PrivacyPolicy";
import TermsAndConditions from "../pages/TermsAndConditions/TermsAndConditions";
import RefundPolicy from "../pages/RefundPolicy/RefundPolicy";
import Contact from "../pages/Contact/Contact";
import Faq from "../pages/FAQ/Faq";
import Login from "../pages/Login/Login";
import Register from "../pages/Register/Register";
import Search from "../pages/Search/Search";
// import PropertyDetails from "../pages/PropertyDetails/PropertyDetails";
import Dashboard from "../pages/Dashboard/Dashboard";
import Admin from "../pages/Admin/Admin";
import NotFound from "../pages/NotFound/NotFound";
import HotelDetails from "@/pages/HotelDetails/HotelDetails";

import TravelerStories from "@/pages/travelerStories/TravelerStories";
import StoryDetails from "@/pages/travelerStories/StoryDetails";

import Booking from "@/pages/Booking/Booking";


export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
        <Route path="/refund-policy" element={<RefundPolicy />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/search" element={<Search />} />
        <Route path="/hotel/:id" element={<HotelDetails />} />
        <Route path="/traveler-stories" element={<TravelerStories />} />
        <Route path="/traveler-stories/:id" element={<StoryDetails />} />
        <Route path="/booking/:hotelId" element={<Booking />} />
      </Route>

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/admin" element={<Admin />} />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
