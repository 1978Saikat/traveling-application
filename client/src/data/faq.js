/* ==========================================================
   faq.js

   Purpose:
   --------
   Centralized FAQ data for the entire application.

   Used By:
   --------
   • Contact Page (FAQ Preview)
   • FAQ Page
   • Future Help Center

   Backend Ready:
   --------------
   This structure matches how the backend API
   will return FAQ data later.

========================================================== */

/* ==========================================================
   FAQ Categories
========================================================== */

export const faqCategories = [
    {
        id: "booking",
        title: "Booking",
        slug: "booking",

        questions: [
            {
                id: 1,
                question: "How can I book a hotel or homestay?",
                answer:
                    "Search your destination, choose your travel dates, select your preferred property, and complete the booking by making the payment.",
            },

            {
                id: 2,
                question: "Can I modify my reservation later?",
                answer:
                    "Yes. If the property allows modifications, you can update your booking from the My Bookings section before check-in.",
            },

            {
                id: 3,
                question: "When will I receive my booking confirmation?",
                answer:
                    "Booking confirmations are usually sent within a few minutes after successful payment.",
            },
        ],
    },

    {
        id: "payments",
        title: "Payments",
        slug: "payments",

        questions: [
            {
                id: 4,
                question: "Which payment methods are accepted?",
                answer:
                    "We accept credit cards, debit cards, UPI, net banking and supported digital wallets.",
            },

            {
                id: 5,
                question: "Is my payment secure?",
                answer:
                    "Yes. All online payments are processed through secure encrypted payment gateways.",
            },
        ],
    },

    {
        id: "hotels",
        title: "Hotels",
        slug: "hotels",

        questions: [
            {
                id: 6,
                question: "Can I request an early check-in?",
                answer:
                    "Yes. Early check-in depends on room availability and the hotel's policy.",
            },

            {
                id: 7,
                question: "Are hotel taxes included in the price?",
                answer:
                    "Taxes are displayed separately whenever applicable before you complete your booking.",
            },
        ],
    },

    {
        id: "homestays",
        title: "Homestays",
        slug: "homestays",

        questions: [
            {
                id: 8,
                question: "Are all homestays verified?",
                answer:
                    "Yes. Every listed homestay goes through our verification process before being published.",
            },

            {
                id: 9,
                question: "Can I contact the host before booking?",
                answer:
                    "In supported properties, you can communicate through our platform after sending a booking enquiry.",
            },
        ],
    },

    {
        id: "cancellations",
        title: "Cancellations",
        slug: "cancellations",

        questions: [
            {
                id: 10,
                question: "How can I cancel my booking?",
                answer:
                    "You can cancel your booking from your account before the free cancellation period ends. Refund eligibility depends on the property's cancellation policy.",
            },

            {
                id: 11,
                question: "Is there a cancellation fee?",
                answer:
                    "Cancellation charges depend on the property's cancellation policy shown during booking.",
            },
        ],
    },

    {
        id: "refunds",
        title: "Refunds",
        slug: "refunds",

        questions: [
            {
                id: 12,
                question: "When will I receive my refund?",
                answer:
                    "Refunds are generally processed within 5–10 business days after cancellation approval.",
            },

            {
                id: 13,
                question: "How can I check my refund status?",
                answer:
                    "You can track your refund from the My Bookings section in your account.",
            },
        ],
    },

    {
        id: "cab-services",
        title: "Cab Services",
        slug: "cab-services",

        questions: [
            {
                id: 14,
                question: "Can I book an airport pickup?",
                answer:
                    "Yes. Airport pickup can be selected while booking if the service is available for your destination.",
            },

            {
                id: 15,
                question: "Can I cancel my cab booking?",
                answer:
                    "Yes. Cab bookings can be cancelled according to the applicable cancellation policy.",
            },
        ],
    },

    {
        id: "food-packages",
        title: "Food Packages",
        slug: "food-packages",

        questions: [
            {
                id: 16,
                question: "Can I pre-order meals?",
                answer:
                    "Yes. Available meal packages can be added during the booking process.",
            },

            {
                id: 17,
                question: "Are vegetarian meal options available?",
                answer:
                    "Yes. Vegetarian and other meal preferences are available wherever supported by the property.",
            },
        ],
    },
];

/* ==========================================================
   Contact Page FAQ Preview

   Shows only the first four FAQs.

========================================================== */

export const contactFaq = faqCategories
    .flatMap((category) => category.questions)
    .slice(0, 4);