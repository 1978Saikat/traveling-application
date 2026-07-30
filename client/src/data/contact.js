/* ==========================================================
   contact.js

   Purpose:
   --------
   Centralized data source for the Contact page.

   Used By:
   --------
   • ContactHero.jsx
   • ContactInformation.jsx
   • ContactForm.jsx
   • BusinessHours.jsx
   • OfficeLocation.jsx
   • FAQPreview.jsx

   Benefits:
   ---------
   • Single source of truth
   • Easy backend integration later
   • Easy localization
   • Easy maintenance

========================================================== */

import {
    FaLocationDot,
    FaPhone,
    FaEnvelope,
    FaClock,
} from "react-icons/fa6";

/* ==========================================================
   Hero Section
========================================================== */

export const contactHero = {
    badge: "We're Here to Help",

    title: "Contact TravelMate",

    description:
        "Have questions about bookings, hotels, payments, or your upcoming trip? Our travel experts are always ready to assist you.",
};

/* ==========================================================
   Contact Information
========================================================== */

export const contactInformation = [
    {
        id: 1,

        icon: FaLocationDot,

        title: "Office Address",

        value: "Kolkata, West Bengal, India",

        description:
            "Visit our office during business hours for travel assistance.",
    },

    {
        id: 2,

        icon: FaPhone,

        title: "Phone Number",

        value: "+91 98765 43210",

        description:
            "Available Monday to Saturday during business hours.",

        link: "tel:+919876543210",
    },

    {
        id: 3,

        icon: FaEnvelope,

        title: "Email Address",

        value: "support@travelmate.com",

        description:
            "We'll usually reply within 24 hours.",

        link: "mailto:support@travelmate.com",
    },
];

/* ==========================================================
   Business Hours
========================================================== */

export const businessHours = [
    {
        id: 1,

        day: "Monday",

        hours: "9:00 AM - 7:00 PM",
    },

    {
        id: 2,

        day: "Tuesday",

        hours: "9:00 AM - 7:00 PM",
    },

    {
        id: 3,

        day: "Wednesday",

        hours: "9:00 AM - 7:00 PM",
    },

    {
        id: 4,

        day: "Thursday",

        hours: "9:00 AM - 7:00 PM",
    },

    {
        id: 5,

        day: "Friday",

        hours: "9:00 AM - 7:00 PM",
    },

    {
        id: 6,

        day: "Saturday",

        hours: "10:00 AM - 5:00 PM",
    },

    {
        id: 7,

        day: "Sunday",

        hours: "Closed",
    },
];

/* ==========================================================
   Office Location
========================================================== */

export const officeLocation = {
    city: "Kolkata",

    state: "West Bengal",

    country: "India",

    googleMap:
        "https://www.google.com/maps/place/Kolkata,+West+Bengal",
};

/* ==========================================================
   Contact Form
========================================================== */

export const contactFormFields = [
    {
        id: 1,

        name: "fullName",

        label: "Full Name",

        type: "text",

        placeholder: "Enter your full name",

        required: true,
    },

    {
        id: 2,

        name: "email",

        label: "Email Address",

        type: "email",

        placeholder: "Enter your email",

        required: true,
    },

    {
        id: 3,

        name: "phone",

        label: "Phone Number",

        type: "tel",

        placeholder: "Enter your phone number",

        required: false,
    },

    {
        id: 4,

        name: "subject",

        label: "Subject",

        type: "text",

        placeholder: "Booking, Payment, Hotel, etc.",

        required: true,
    },

    {
        id: 5,

        name: "message",

        label: "Message",

        type: "textarea",

        placeholder: "Write your message here...",

        required: true,
    },
];

/* ==========================================================
   FAQ Preview
========================================================== */

export const contactFaq = [
    {
        id: 1,

        question: "How can I cancel my booking?",
    },

    {
        id: 2,

        question: "Can I modify my reservation later?",
    },

    {
        id: 3,

        question: "When will I receive my booking confirmation?",
    },

    {
        id: 4,

        question: "How do I contact customer support?",
    },
];