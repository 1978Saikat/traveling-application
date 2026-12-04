/*
==========================================================
paymentDetails.js

Purpose:
--------
Stores the Traveling platform's payment information.

Payment Methods:
----------------
1. UPI
   - Google Pay
   - PhonePe
   - Amazon Pay
   - Other UPI applications
   - UPI QR Code

2. Bank Transfer
   - IMPS
   - NEFT

Future Backend:
---------------
This static data can later be replaced with API data
without rebuilding the Payment page.

IMPORTANT:
----------
Replace the empty payment details with the platform's
actual verified bank and UPI information before use.
==========================================================
*/
import demoUpiQr from "@/assets/images/payment/demo-upi-qr.png";

const paymentDetails = {
    platformName: "Traveling",
    currency: "INR",

    // DEMO UPI Payment Information
    upi: {
        enabled: true,
        payeeName: "Traveling Demo",
        upiId: "travelingdemo@example.invalid",
        qrCode: demoUpiQr,
        supportedApps: [
            "Google Pay",
            "PhonePe",
            "Amazon Pay",
            "Any UPI App",
        ],
    },

    // DEMO Bank Transfer Information
    bankTransfer: {
        enabled: true,

        accountHolderName: "Traveling Demo",

        bankName: "Demo National Bank",

        accountNumber: "0000000000000000",

        ifscCode: "DEMO0000001",

        branchName: "Demo Branch",

        accountType: "Current Account",

        supportedMethods: [
            "IMPS",
            "NEFT",
        ],
    },

    // Payment Instructions
    instructions: [
        "Pay the exact booking amount displayed on the payment page.",
        "Use the Traveling platform's UPI ID or QR code.",
        "You can also transfer the amount using IMPS or NEFT.",
        "Keep your payment transaction reference number.",
        "Submit your payment reference for manual verification.",
        "Your booking will be confirmed after payment verification.",
    ],

    isDemo: true,

    demoMessage:
        "DEMO PAYMENT DETAILS - These details are for display and testing only. Do not transfer money.",
};

export default paymentDetails;