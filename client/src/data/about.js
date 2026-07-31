/* ==========================================================
   about.js

   Purpose:
   --------
   Centralized data source for the About Us page.

   Used By:
   --------
   • AboutHero.jsx
   • AboutStory.jsx
   • AboutServices.jsx
   • JourneyTimeline.jsx
   • ServiceLocations.jsx
   • ImageGallery.jsx
   • WhyChooseUs.jsx
   • AboutCTA.jsx

   Benefits:
   ---------
   • Single source of truth
   • Backend-ready architecture
   • Easy maintenance
   • Easy localization
   • No frontend changes required after backend integration

========================================================== */

import {
    FaHotel,
    FaHouse,
    FaTaxi,
    FaUtensils,
    FaShieldHeart,
    FaHeadset,
    FaEarthAsia,
    FaUsers,
    FaAward,
    FaHeart,
} from "react-icons/fa6";

/* ==========================================================
   Hero Section
========================================================== */

export const aboutHero = {
    title: "Discover India with TravelMate",

    subtitle:
        "Creating memorable journeys through carefully selected hotels, homestays and travel experiences.",

    description:
        "TravelMate connects travelers with comfortable accommodations, trusted transportation and authentic local experiences across India.",

    backgroundImage: "/images/about/about-hero.jpg",

    buttonText: "Explore Destinations",

    buttonLink: "/search",
};

/* ==========================================================
   Who We Are
========================================================== */

import aboutStoryimg from "@/assets/images/about/aboutStoryimg.png";

export const aboutStory = {
    title: "Who We Are",

    description: [
        "TravelMate is a travel booking platform built with one mission: making travel planning simple, reliable and enjoyable.",

        "We carefully connect travelers with hotels, homestays, transportation and local experiences while ensuring quality, comfort and transparency.",

        "Our goal is to become one trusted platform where every traveler can confidently plan their next adventure."
    ],

    image: aboutStoryimg,
};

/* ==========================================================
   Services
========================================================== */

export const aboutServices = [
    {
        id: 1,
        title: "Hotels",
        description:
            "Verified hotels for business, family and leisure travel.",
        icon: FaHotel,
    },
    {
        id: 2,
        title: "Homestays",
        description:
            "Experience authentic local hospitality and unique stays.",
        icon: FaHouse,
    },
    {
        id: 3,
        title: "Cab Services",
        description:
            "Reliable transportation for local sightseeing and airport transfers.",
        icon: FaTaxi,
    },
    {
        id: 4,
        title: "Food Packages",
        description:
            "Enjoy local cuisine with curated meal options.",
        icon: FaUtensils,
    },
    {
        id: 5,
        title: "Secure Booking",
        description:
            "Safe booking experience with transparent pricing.",
        icon: FaShieldHeart,
    },
    {
        id: 6,
        title: "24/7 Support",
        description:
            "Dedicated customer support whenever you need assistance.",
        icon: FaHeadset,
    },
];

/* ==========================================================
   Journey Timeline
========================================================== */

export const journeyTimeline = [
    {
        id: 1,
        year: "2026",
        title: "TravelMate Started",
        description:
            "Our journey began with a vision to simplify travel booking.",
    },

    {
        id: 2,
        year: "2027",
        title: "Hotel Booking",
        description:
            "Expanded with verified hotel booking across India.",
    },

    {
        id: 3,
        year: "2028",
        title: "Homestays",
        description:
            "Added authentic homestays for local travel experiences.",
    },

    {
        id: 4,
        year: "Future",
        title: "Nationwide Expansion",
        description:
            "Planning to expand services across every major destination.",
    },
];

/* ==========================================================
   Service Locations
========================================================== */

import gallery1 from "@/assets/images/about/gallery-1.jpg";
import gallery2 from "@/assets/images/about/gallery-2.jpg";
import gallery3 from "@/assets/images/about/gallery-3.jpg";
import gallery4 from "@/assets/images/about/gallery-4.jpg";
import gallery5 from "@/assets/images/about/gallery-5.jpg";
import gallery6 from "@/assets/images/about/gallery-6.jpg";

export const serviceLocations = [
    {
        id: 1,
        name: "Darjeeling",
        image: gallery1,
    },

    {
        id: 2,
        name: "Kalimpong",
        image: gallery2,
    },

    {
        id: 3,
        name: "Digha",
        image: gallery3,
    },

    {
        id: 4,
        name: "Sundarbans",
        image: gallery4,
    },

    {
        id: 5,
        name: "Purulia",
        image: gallery5,
    },

    {
        id: 6,
        name: "Shantiniketan",
        image: gallery6,
    },
];

/* ==========================================================
   Gallery Images
========================================================== */



export const galleryImages = [
    {
        id: 1,
        title: "Darjeeling",
        image: gallery1,
    },
    {
        id: 2,
        title: "Kalimpong",
        image: gallery2,
    },
    {
        id: 3,
        title: "Sundarbans",
        image: gallery3,
    },
    {
        id: 4,
        title: "Digha",
        image: gallery4,
    },
    {
        id: 5,
        title: "Purulia",
        image: gallery5,
    },
    {
        id: 6,
        title: "Shantiniketan",
        image: gallery6,
    },
];

/* ==========================================================
   Why Choose Us
========================================================== */

export const whyChooseUs = [
    {
        id: 1,
        title: "Trusted Platform",
        description:
            "Verified accommodations and reliable booking experience.",
        icon: FaAward,
    },

    {
        id: 2,
        title: "Local Expertise",
        description:
            "Discover authentic destinations and hidden gems.",
        icon: FaEarthAsia,
    },

    {
        id: 3,
        title: "Customer First",
        description:
            "Dedicated support before, during and after your journey.",
        icon: FaUsers,
    },

    {
        id: 4,
        title: "Passion For Travel",
        description:
            "Built by travelers for travelers.",
        icon: FaHeart,
    },
];

/* ==========================================================
   CTA
========================================================== */

export const aboutCTA = {
    title: "Start Your Next Adventure With TravelMate",

    description:
        "Discover beautiful destinations, comfortable stays, trusted local services, and unforgettable travel experiences. Let TravelMate be your trusted companion on every journey.",

    backgroundImage: "/images/about/about-cta.jpg",

    primaryButtonText: "Explore Destinations",

    primaryButtonLink: "/search",

    secondaryButtonText: "Contact Us",

    secondaryButtonLink: "/contact",
};