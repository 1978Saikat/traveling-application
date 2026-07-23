import { Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

import Home from "../pages/Home/Home";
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

import BookingPage from "@/pages/BookingPage/BookingPage";


export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<Search />} />
        <Route path="/hotel/:id" element={<HotelDetails />} />
        <Route path="/traveler-stories" element={<TravelerStories />} />
        <Route path="/traveler-stories/:id" element={<StoryDetails />} />
        <Route path="/booking" element={<BookingPage />} />
      </Route>

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/admin" element={<Admin />} />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
