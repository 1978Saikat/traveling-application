/* ==========================================================
   terms-and-conditions.js

   Purpose:
   --------
   Centralized Terms & Conditions content.

   Used By:
   --------
   • TermsAndConditions.jsx

   Benefits:
   ---------
   • Single source of truth
   • Easy backend integration
   • Easy maintenance
   • Easy localization

========================================================== */

export const termsAndConditions = {
    title: "Terms & Conditions",

    lastUpdated: "31 July 2026",

    introduction:
        "Welcome to TravelMate. By accessing or using our website and services, you agree to comply with these Terms & Conditions. Please read them carefully before making any booking.",

    sections: [
        {
            id: 1,
            title: "Acceptance of Terms",
            content: [
                "By using TravelMate, you agree to these Terms & Conditions.",
                "If you do not agree with any part of these terms, you should discontinue using our services."
            ]
        },

        {
            id: 2,
            title: "Booking Services",
            content: [
                "TravelMate provides hotel, homestay, transportation, and travel-related booking services.",
                "All bookings are subject to availability and confirmation by the service provider."
            ]
        },

        {
            id: 3,
            title: "User Responsibilities",
            content: [
                "Provide accurate and complete information while making bookings.",
                "Maintain the confidentiality of your account credentials.",
                "Use the platform only for lawful purposes."
            ]
        },

        {
            id: 4,
            title: "Payments",
            content: [
                "Payments must be completed through our approved payment methods.",
                "Prices may change without prior notice until a booking is confirmed.",
                "Applicable taxes and service charges may apply."
            ]
        },

        {
            id: 5,
            title: "Cancellations & Refunds",
            content: [
                "Cancellation and refund policies vary depending on the hotel or service provider.",
                "Please review the cancellation policy before completing your booking."
            ]
        },

        {
            id: 6,
            title: "Limitation of Liability",
            content: [
                "TravelMate acts as a booking platform connecting travelers with service providers.",
                "We are not responsible for delays, cancellations, or service quality provided by third-party partners."
            ]
        },

        {
            id: 7,
            title: "Changes to These Terms",
            content: [
                "TravelMate may update these Terms & Conditions from time to time.",
                "Continued use of the platform after updates constitutes acceptance of the revised terms."
            ]
        },

        {
            id: 8,
            title: "Contact Us",
            content: [
                "If you have any questions regarding these Terms & Conditions, please contact us through our Contact Us page."
            ]
        }
    ]
};