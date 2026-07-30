/* ==========================================================
   filters.js

   Purpose:
   --------
   Centralized filter data used throughout the
   Search Results page.

   Used By:
   --------
   • PropertyTypeFilter.jsx
   • PriceRangeFilter.jsx
   • StarRatingFilter.jsx
   • GuestRatingFilter.jsx
   • FacilitiesFilter.jsx
   • MealPlanFilter.jsx
   • CancellationPolicyFilter.jsx

   Future Enhancements:
   --------------------
   • Load from Backend API
   • Admin Managed Filters
   • Internationalization (i18n)

========================================================== */

import {
    FaWifi,
    FaSwimmingPool,
    FaParking,
    FaDumbbell,
    FaSpa,
    FaShuttleVan,
    FaDog,
    FaCoffee,
    FaUtensils,
    FaConciergeBell,
    FaBreadSlice,
    FaCheckCircle,
    FaExclamationTriangle,
    FaTimesCircle,
} from "react-icons/fa";

import { MdRestaurant } from "react-icons/md";

/* ==========================================================
    Property Types
========================================================== */

export const propertyTypes = [
    {
        id: 1,
        name: "Hotels",
    },
    {
        id: 2,
        name: "Resorts",
    },
    {
        id: 3,
        name: "Homestays",
    },
    {
        id: 4,
        name: "Apartments",
    },
    {
        id: 5,
        name: "Villas",
    },
];

/* ==========================================================
    Star Ratings
========================================================== */

export const starRatings = [
    {
        id: 5,
        label: "★★★★★ (5 Star)",
    },
    {
        id: 4,
        label: "★★★★☆ (4 Star)",
    },
    {
        id: 3,
        label: "★★★☆☆ (3 Star)",
    },
    {
        id: 2,
        label: "★★☆☆☆ (2 Star)",
    },
    {
        id: 1,
        label: "★☆☆☆☆ (1 Star)",
    },
];

/* ==========================================================
    Guest Ratings
========================================================== */

export const guestRatings = [
    {
        id: 9,
        label: "Excellent (9+)",
        description: "Exceptional guest experience",
    },
    {
        id: 8,
        label: "Very Good (8+)",
        description: "Highly recommended",
    },
    {
        id: 7,
        label: "Good (7+)",
        description: "Comfortable stay",
    },
    {
        id: 6,
        label: "Pleasant (6+)",
        description: "Decent value",
    },
];

/* ==========================================================
    Facilities
========================================================== */

export const facilities = [
    {
        id: 1,
        icon: FaWifi,
        name: "Free WiFi",
    },
    {
        id: 2,
        icon: FaParking,
        name: "Free Parking",
    },
    {
        id: 3,
        icon: FaSwimmingPool,
        name: "Swimming Pool",
    },
    {
        id: 4,
        icon: MdRestaurant,
        name: "Restaurant",
    },
    {
        id: 5,
        icon: FaSpa,
        name: "Spa",
    },
    {
        id: 6,
        icon: FaDumbbell,
        name: "Gym",
    },
    {
        id: 7,
        icon: FaShuttleVan,
        name: "Airport Shuttle",
    },
    {
        id: 8,
        icon: FaDog,
        name: "Pet Friendly",
    },
];

/* ==========================================================
    Meal Plans
========================================================== */

export const mealPlans = [
    {
        id: 1,
        icon: FaCoffee,
        name: "Breakfast Included",
        description: "Morning breakfast included",
    },
    {
        id: 2,
        icon: FaUtensils,
        name: "Half Board",
        description: "Breakfast & Dinner",
    },
    {
        id: 3,
        icon: FaConciergeBell,
        name: "Full Board",
        description: "Breakfast, Lunch & Dinner",
    },
    {
        id: 4,
        icon: FaBreadSlice,
        name: "Room Only",
        description: "Accommodation without meals",
    },
];

/* ==========================================================
    Cancellation Policies
========================================================== */

export const cancellationPolicies = [
    {
        id: 1,
        icon: FaCheckCircle,
        name: "Free Cancellation",
        description: "Cancel before the deadline with no extra charges.",
        color: "text-green-600",
    },
    {
        id: 2,
        icon: FaExclamationTriangle,
        name: "Partially Refundable",
        description: "A partial refund is available based on hotel policy.",
        color: "text-amber-500",
    },
    {
        id: 3,
        icon: FaTimesCircle,
        name: "Non-Refundable",
        description: "No refund after booking confirmation.",
        color: "text-red-600",
    },
];