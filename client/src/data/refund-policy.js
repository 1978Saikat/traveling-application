/* ==========================================================
   refund-policy.js

   Purpose:
   --------
   Centralized Refund Policy content.

   Used By:
   --------
   • RefundPolicy.jsx

   Benefits:
   ---------
   • Single source of truth
   • Easy backend integration
   • Easy maintenance
   • Easy localization

========================================================== */

export const refundPolicy = {
    title: "Refund Policy",

    lastUpdated: "31 July 2026",

    introduction:
        "At TravelMate, we strive to provide a transparent and fair refund process. Refund eligibility depends on the booking type, cancellation timing, and the policies of our travel partners. Please review the following information before requesting a refund.",

    sections: [
        {
            id: 1,
            title: "Hotel Booking Refunds",
            content: [
                "Refund eligibility depends on the cancellation policy selected during booking.",
                "Bookings cancelled within the free cancellation period are eligible for a full refund.",
                "Non-refundable bookings cannot be refunded unless required by applicable law.",
                "No-show bookings are generally not eligible for a refund."
            ]
        },

        {
            id: 2,
            title: "Homestay Refunds",
            content: [
                "Each homestay host may have different cancellation and refund policies.",
                "Partial refunds may apply depending on the cancellation timing.",
                "Cleaning fees or service charges may not always be refundable."
            ]
        },

        {
            id: 3,
            title: "Cab Service Refunds",
            content: [
                "A full refund will be processed if no driver is assigned.",
                "Refund eligibility depends on the cancellation timing.",
                "Late cancellations may incur cancellation charges."
            ]
        },

        {
            id: 4,
            title: "Food Package Refunds",
            content: [
                "Orders cancelled before preparation may qualify for a full refund.",
                "Prepared or delivered food packages are generally non-refundable.",
                "Refunds may be issued if the restaurant cancels the order."
            ]
        },

        {
            id: 5,
            title: "Refund Processing Time",
            content: [
                "Credit Card: 5–7 business days.",
                "Debit Card: 5–7 business days.",
                "UPI Payments: 2–5 business days.",
                "Net Banking: 5–7 business days.",
                "Digital Wallets: 2–5 business days."
            ]
        },

        {
            id: 6,
            title: "Non-Refundable Situations",
            content: [
                "Promotional or discounted bookings marked as non-refundable.",
                "Missed check-ins or no-show reservations.",
                "Violations of hotel or homestay policies.",
                "Services already consumed or completed."
            ]
        },

        {
            id: 7,
            title: "Exceptional Circumstances",
            content: [
                "Refund requests caused by natural disasters, government restrictions, or other force majeure events will be reviewed individually.",
                "TravelMate will work with our partners to provide the best possible resolution."
            ]
        },

        {
            id: 8,
            title: "Need Assistance?",
            content: [
                "If you have questions regarding your refund, please contact our Customer Support team through the Contact Us page. We will be happy to assist you."
            ]
        }
    ]
};