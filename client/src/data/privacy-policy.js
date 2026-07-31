/* ==========================================================
   privacy-policy.js

   Purpose:
   --------
   Centralized Privacy Policy content.

   Used By:
   --------
   • PrivacyPolicy.jsx

   Benefits:
   ---------
   • Single source of truth
   • Easy backend integration
   • Easy maintenance
   • Easy localization

========================================================== */

export const privacyPolicy = {
    title: "Privacy Policy",

    lastUpdated: "31 July 2026",

    introduction:
        "At TravelMate, we value your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, store, and protect your information when you use our platform.",

    sections: [
        {
            id: 1,
            title: "Information We Collect",
            content: [
                "Personal information such as your name, email address, phone number, and account details.",
                "Booking information including destinations, accommodation preferences, and travel dates.",
                "Payment-related information processed securely through trusted payment providers.",
                "Device, browser, and usage information to improve our services."
            ]
        },

        {
            id: 2,
            title: "How We Use Your Information",
            content: [
                "Process bookings and provide travel services.",
                "Respond to customer support requests.",
                "Improve our website and user experience.",
                "Send booking confirmations and important notifications.",
                "Provide promotional offers if you have opted in."
            ]
        },

        {
            id: 3,
            title: "Information Sharing",
            content: [
                "We do not sell your personal information.",
                "Information may be shared with hotels, homestays, transport providers, and payment partners only to complete your booking.",
                "We may disclose information if required by law."
            ]
        },

        {
            id: 4,
            title: "Data Security",
            content: [
                "We use industry-standard security measures to protect your information.",
                "Although we strive for maximum security, no online system can guarantee complete protection."
            ]
        },

        {
            id: 5,
            title: "Cookies",
            content: [
                "TravelMate uses cookies to improve functionality, remember preferences, and analyze website traffic."
            ]
        },

        {
            id: 6,
            title: "Your Rights",
            content: [
                "Access your personal information.",
                "Request corrections to inaccurate information.",
                "Request deletion of your account where applicable.",
                "Opt out of marketing communications."
            ]
        },

        {
            id: 7,
            title: "Contact Us",
            content: [
                "If you have any questions regarding this Privacy Policy, please contact us through our Contact Us page."
            ]
        }
    ]
};