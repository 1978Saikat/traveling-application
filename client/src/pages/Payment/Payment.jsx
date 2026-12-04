import { useState } from "react";
import { useLocation, Link } from "react-router-dom";

import { FaArrowLeft, FaCheck, FaCopy, FaShieldHalved } from "react-icons/fa6";

import hotels from "@/data/hotels";
import homestays from "@/data/homestays";
import paymentDetails from "@/data/paymentDetails";

export default function Payment() {
  const location = useLocation();

  const {
    propertyType,
    propertyId,
    propertySlug,
    guests = 2,
    bookingId,
  } = location.state || {};

  const [activeMethod, setActiveMethod] = useState("upi");
  const [copied, setCopied] = useState("");

  const [bankTransferMethod, setBankTransferMethod] = useState("IMPS");

  const [transactionReference, setTransactionReference] = useState("");
  const [paymentDate, setPaymentDate] = useState("");
  const [paymentRemarks, setPaymentRemarks] = useState("");

  const [paymentSubmitted, setPaymentSubmitted] = useState(false);
  const [submissionError, setSubmissionError] = useState("");

  // ==========================================
  // Selected Property
  // ==========================================

  const propertyList = propertyType === "hotel" ? hotels : homestays;

  const selectedProperty = propertyList.find(
    (property) => property.id === propertyId || property.slug === propertySlug,
  );

  // ==========================================
  // Property Information
  // ==========================================

  const propertyImage =
    selectedProperty?.thumbnail ||
    selectedProperty?.images?.[0] ||
    selectedProperty?.gallery?.[0];

  const propertyName = selectedProperty?.name || "Selected Property";

  const propertyAddress =
    selectedProperty?.location?.address || "Location not available";

  // ==========================================
  // Static Demo Pricing
  // ==========================================

  const priceDetails = [
    { label: "Room Charges (3 Nights)", amount: 37497 },
    { label: "Food Package", amount: 799 },
    { label: "Airport Transfer", amount: 1499 },
    { label: "Taxes & Fees", amount: 4125 },
  ];

  const totalAmount = 43920;

  // ==========================================
  // Copy Payment Information
  // ==========================================

  const handleCopy = async (value, field) => {
    try {
      await navigator.clipboard.writeText(value);

      setCopied(field);

      setTimeout(() => {
        setCopied("");
      }, 2000);
    } catch {
      setCopied("");
    }
  };

  const handleSubmitPayment = (e) => {
    e.preventDefault();

    setSubmissionError("");

    const reference = transactionReference.trim();

    if (!reference) {
      setSubmissionError("Please enter your transaction reference number.");
      return;
    }

    if (!paymentDate) {
      setSubmissionError("Please select your payment date.");
      return;
    }

    if (!bookingId) {
      setSubmissionError("Booking information is missing. Please try again.");
      return;
    }

    try {
      // Get existing bookings
      const existingBookings = JSON.parse(
        localStorage.getItem("travelmateBookings") || "[]",
      );

      // Validate booking storage
      if (!Array.isArray(existingBookings)) {
        throw new Error("Invalid booking storage format.");
      }

      // Find the matching booking
      const bookingIndex = existingBookings.findIndex(
        (booking) => booking.id === bookingId,
      );

      if (bookingIndex === -1) {
        setSubmissionError("Booking record not found. Please try again.");
        return;
      }

      // Get existing payment submissions
      const existingPayments = JSON.parse(
        localStorage.getItem("travelmatePaymentSubmissions") || "[]",
      );

      // Validate payment storage
      if (!Array.isArray(existingPayments)) {
        throw new Error("Invalid payment storage format.");
      }

      // Prevent duplicate submission for the same booking
      const alreadySubmitted = existingPayments.some(
        (payment) => payment.bookingId === bookingId,
      );

      if (alreadySubmitted) {
        setSubmissionError(
          "Payment details have already been submitted for this booking.",
        );
        return;
      }

      // Create payment record
      const paymentRecord = {
        id: `PAY-${Date.now()}`,
        bookingId,

        propertyType,
        propertyId,
        propertySlug,
        propertyName,

        guests,
        amount: totalAmount,

        paymentMethod: activeMethod === "upi" ? "UPI" : bankTransferMethod,

        transactionReference: reference,
        paymentDate,
        remarks: paymentRemarks.trim(),

        paymentStatus: "Pending Verification",

        submittedAt: new Date().toISOString(),
      };

      // Update the matching booking
      const updatedBookings = [...existingBookings];

      updatedBookings[bookingIndex] = {
        ...updatedBookings[bookingIndex],

        paymentStatus: "Pending Verification",
        bookingStatus: "Payment Verification Pending",

        updatedAt: new Date().toISOString(),
      };

      // Save updated booking and payment records
      localStorage.setItem(
        "travelmateBookings",
        JSON.stringify(updatedBookings),
      );

      localStorage.setItem(
        "travelmatePaymentSubmissions",
        JSON.stringify([...existingPayments, paymentRecord]),
      );

      setPaymentSubmitted(true);
    } catch (error) {
      console.error("Payment submission error:", error);

      setSubmissionError("Unable to save payment details. Please try again.");
    }
  };

  // ==========================================
  // Invalid Booking State
  // ==========================================

  if (!propertyType || !selectedProperty) {
    return (
      <section className="min-h-screen bg-slate-50 px-4 py-16">
        <div className="mx-auto max-w-xl rounded-2xl bg-white p-8 text-center shadow-sm">
          <h1 className="text-2xl font-bold text-slate-900">
            Booking Information Not Found
          </h1>

          <p className="mt-3 text-gray-600">
            Please select a property and start your booking again.
          </p>

          <Link
            to="/"
            className="mt-6 inline-flex rounded-xl bg-sky-600 px-6 py-3 font-semibold text-white transition hover:bg-sky-700"
          >
            Back to Home
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-slate-50 py-8 md:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ==========================================
            Page Header
        ========================================== */}

        <div className="mb-8">
          <Link
            to="/booking"
            className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-gray-600 transition hover:text-sky-600"
          >
            <FaArrowLeft />
            Back to Booking
          </Link>

          <h1 className="text-2xl font-bold text-slate-900 md:text-4xl">
            Complete Your Payment
          </h1>

          <p className="mt-3 text-gray-600">
            Choose your preferred payment method to continue.
          </p>
        </div>

        {/* ==========================================
            Demo Payment Notice
        ========================================== */}

        <div className="mb-8 rounded-xl border border-amber-300 bg-amber-50 p-4">
          <p className="text-sm font-semibold text-amber-800">
            {paymentDetails.demoMessage}
          </p>
        </div>

        {/* ==========================================
            Main Layout
        ========================================== */}

        <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
          {/* ==========================================
              Payment Methods
          ========================================== */}

          <div className="space-y-6">
            <section className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
              <div className="border-b border-gray-200 px-5 py-5 md:px-6">
                <h2 className="text-xl font-bold text-slate-900">
                  Select Payment Method
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Select how you would like to pay.
                </p>
              </div>

              {/* Payment Tabs */}

              <div className="grid grid-cols-2 gap-3 p-5 md:px-6">
                <button
                  type="button"
                  onClick={() => setActiveMethod("upi")}
                  className={`rounded-xl border p-4 text-left transition ${
                    activeMethod === "upi"
                      ? "border-sky-500 bg-sky-50"
                      : "border-gray-200 hover:border-gray-400"
                  }`}
                >
                  <span className="block font-semibold text-slate-900">
                    UPI Payment
                  </span>

                  <span className="mt-1 block text-xs text-gray-500">
                    QR Code and UPI ID
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveMethod("bank")}
                  className={`rounded-xl border p-4 text-left transition ${
                    activeMethod === "bank"
                      ? "border-sky-500 bg-sky-50"
                      : "border-gray-200 hover:border-gray-400"
                  }`}
                >
                  <span className="block font-semibold text-slate-900">
                    Bank Transfer
                  </span>

                  <span className="mt-1 block text-xs text-gray-500">
                    IMPS / NEFT
                  </span>
                </button>
              </div>

              {/* ======================================
                  UPI Payment
              ====================================== */}

              {activeMethod === "upi" && (
                <div className="border-t border-gray-200 p-5 md:p-6">
                  <h3 className="text-lg font-semibold text-slate-900">
                    Pay using UPI
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-gray-500">
                    Use any supported UPI application to scan the QR code or use
                    the UPI ID.
                  </p>

                  {/* Supported Apps */}

                  <div className="mt-5 flex flex-wrap gap-2">
                    {paymentDetails.upi.supportedApps.map((app) => (
                      <span
                        key={app}
                        className="rounded-full bg-slate-100 px-4 py-2 text-xs font-medium text-slate-700"
                      >
                        {app}
                      </span>
                    ))}
                  </div>

                  {/* QR Code */}

                  <div className="mt-8 flex flex-col items-center rounded-2xl border border-gray-200 bg-slate-50 p-6">
                    <p className="text-sm font-semibold text-slate-700">
                      Scan QR Code to Pay
                    </p>

                    <div className="mt-5 rounded-xl border border-gray-200 bg-white p-3">
                      <img
                        src={paymentDetails.upi.qrCode}
                        alt="Demo UPI QR Code"
                        className="h-52 w-52 object-contain"
                      />
                    </div>

                    <p className="mt-4 text-sm text-gray-500">Payable Amount</p>

                    <h3 className="mt-1 text-3xl font-bold text-slate-900">
                      ₹{totalAmount.toLocaleString("en-IN")}
                    </h3>
                  </div>

                  {/* UPI ID */}

                  <div className="mt-6">
                    <label className="text-sm font-semibold text-slate-700">
                      Traveling UPI ID
                    </label>

                    <div className="mt-2 flex items-center justify-between gap-3 rounded-xl border border-gray-200 bg-white p-4">
                      <span className="break-all font-medium text-slate-900">
                        {paymentDetails.upi.upiId}
                      </span>

                      <button
                        type="button"
                        onClick={() =>
                          handleCopy(paymentDetails.upi.upiId, "upi")
                        }
                        className="flex shrink-0 items-center gap-2 text-sm font-semibold text-sky-600 hover:text-sky-700"
                      >
                        {copied === "upi" ? <FaCheck /> : <FaCopy />}

                        {copied === "upi" ? "Copied" : "Copy"}
                      </button>
                    </div>

                    <p className="mt-2 text-xs text-gray-500">
                      Payee Name: {paymentDetails.upi.payeeName}
                    </p>
                  </div>
                </div>
              )}

              {/* ======================================
                  Bank Transfer
              ====================================== */}

              {activeMethod === "bank" && (
                <div className="border-t border-gray-200 p-5 md:p-6">
                  <h3 className="text-lg font-semibold text-slate-900">
                    Bank Transfer Details
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-gray-500">
                    Use the following bank details for IMPS or NEFT transfer.
                  </p>

                  <div className="mt-6 space-y-4">
                    {[
                      {
                        label: "Account Holder",
                        value: paymentDetails.bankTransfer.accountHolderName,
                      },
                      {
                        label: "Bank Name",
                        value: paymentDetails.bankTransfer.bankName,
                      },
                      {
                        label: "Account Number",
                        value: paymentDetails.bankTransfer.accountNumber,
                      },
                      {
                        label: "IFSC Code",
                        value: paymentDetails.bankTransfer.ifscCode,
                      },
                      {
                        label: "Branch",
                        value: paymentDetails.bankTransfer.branchName,
                      },
                      {
                        label: "Account Type",
                        value: paymentDetails.bankTransfer.accountType,
                      },
                    ].map((item) => (
                      <div
                        key={item.label}
                        className="flex items-center justify-between gap-4 border-b border-gray-100 pb-3"
                      >
                        <div>
                          <p className="text-sm text-gray-500">{item.label}</p>

                          <p className="mt-1 break-all font-semibold text-slate-900">
                            {item.value}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleCopy(item.value, item.label)}
                          className="shrink-0 text-sm font-semibold text-sky-600 hover:text-sky-700"
                        >
                          {copied === item.label ? "Copied" : <FaCopy />}
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 rounded-xl bg-sky-50 p-4">
                    <p className="text-sm font-semibold text-sky-800">
                      Supported Transfer Methods
                    </p>

                    <div className="mt-2 flex gap-2">
                      {paymentDetails.bankTransfer.supportedMethods.map(
                        (method) => (
                          <span
                            key={method}
                            className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-sky-700"
                          >
                            {method}
                          </span>
                        ),
                      )}
                    </div>
                  </div>
                </div>
              )}
            </section>

            {/* ==========================================
                Payment Instructions
            ========================================== */}

            <section className="rounded-3xl border border-gray-200 bg-white p-5 shadow-sm md:p-6">
              <h2 className="text-xl font-bold text-slate-900">
                Payment Instructions
              </h2>

              <div className="mt-5 space-y-4">
                {paymentDetails.instructions.map((instruction, index) => (
                  <div key={index} className="flex gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sky-100 text-sm font-semibold text-sky-700">
                      {index + 1}
                    </span>

                    <p className="text-sm leading-6 text-gray-600">
                      {instruction}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* ==========================================
    Payment Reference Submission
========================================== */}

            <section className="rounded-3xl border border-gray-200 bg-white p-5 shadow-sm md:p-6">
              <h2 className="text-xl font-bold text-slate-900">
                Submit Payment Details
              </h2>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                After completing your payment, enter the transaction details
                below for verification.
              </p>

              {paymentSubmitted ? (
                /* Submission Success */

                <div className="mt-6 rounded-2xl border border-green-200 bg-green-50 p-5">
                  <div className="flex items-center gap-3">
                    <FaCheck className="text-xl text-green-600" />

                    <h3 className="font-semibold text-green-800">
                      Payment Details Submitted!
                    </h3>
                  </div>

                  <p className="mt-3 text-sm leading-6 text-green-700">
                    Your payment details have been submitted successfully. Our
                    team will verify your transaction.
                  </p>

                  <div className="mt-4 rounded-xl bg-white p-4">
                    <p className="text-sm text-gray-500">Payment Status</p>

                    <p className="mt-1 font-semibold text-amber-600">
                      Pending Verification
                    </p>

                    <p className="mt-3 text-sm text-gray-500">
                      Transaction Reference
                    </p>

                    <p className="mt-1 break-all font-semibold text-slate-900">
                      {transactionReference}
                    </p>
                  </div>
                </div>
              ) : (
                /* Submission Form */

                <form onSubmit={handleSubmitPayment} className="mt-6 space-y-5">
                  {/* Payment Method */}

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Payment Method
                    </label>

                    <input
                      type="text"
                      value={
                        activeMethod === "upi" ? "UPI Payment" : "Bank Transfer"
                      }
                      readOnly
                      className="w-full rounded-xl border border-gray-200 bg-slate-50 px-4 py-3 text-sm text-slate-700"
                    />
                  </div>

                  {/* Bank Transfer Type */}

                  {activeMethod === "bank" && (
                    <div>
                      <label
                        htmlFor="bankTransferMethod"
                        className="mb-2 block text-sm font-semibold text-slate-700"
                      >
                        Transfer Type
                      </label>

                      <select
                        id="bankTransferMethod"
                        value={bankTransferMethod}
                        onChange={(e) => setBankTransferMethod(e.target.value)}
                        className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-sky-500"
                      >
                        <option value="IMPS">IMPS</option>
                        <option value="NEFT">NEFT</option>
                      </select>
                    </div>
                  )}

                  {/* Transaction Reference */}

                  <div>
                    <label
                      htmlFor="transactionReference"
                      className="mb-2 block text-sm font-semibold text-slate-700"
                    >
                      Transaction Reference Number
                      <span className="ml-1 text-red-500">*</span>
                    </label>

                    <input
                      type="text"
                      id="transactionReference"
                      value={transactionReference}
                      onChange={(e) => setTransactionReference(e.target.value)}
                      placeholder="Enter UTR / UPI Transaction ID"
                      required
                      className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-sky-500"
                    />
                  </div>

                  {/* Payment Date */}

                  <div>
                    <label
                      htmlFor="paymentDate"
                      className="mb-2 block text-sm font-semibold text-slate-700"
                    >
                      Payment Date
                      <span className="ml-1 text-red-500">*</span>
                    </label>

                    <input
                      type="date"
                      id="paymentDate"
                      value={paymentDate}
                      onChange={(e) => setPaymentDate(e.target.value)}
                      max={new Date().toLocaleDateString("en-CA")}
                      required
                      className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-sky-500"
                    />
                  </div>

                  {/* Payment Remarks */}

                  <div>
                    <label
                      htmlFor="paymentRemarks"
                      className="mb-2 block text-sm font-semibold text-slate-700"
                    >
                      Remarks
                      <span className="ml-1 font-normal text-gray-400">
                        (Optional)
                      </span>
                    </label>

                    <textarea
                      id="paymentRemarks"
                      rows="3"
                      value={paymentRemarks}
                      onChange={(e) => setPaymentRemarks(e.target.value)}
                      placeholder="Enter any additional payment information..."
                      className="w-full resize-none rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-sky-500"
                    />
                  </div>

                  {/* Error Message */}

                  {submissionError && (
                    <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                      {submissionError}
                    </p>
                  )}

                  {/* Submit Button */}

                  <button
                    type="submit"
                    className="w-full rounded-xl bg-sky-600 px-6 py-3.5 font-semibold text-white transition hover:bg-sky-700"
                  >
                    Submit Payment Details
                  </button>

                  <p className="text-center text-xs leading-5 text-gray-500">
                    Your booking will remain pending until our team verifies
                    your payment.
                  </p>
                </form>
              )}
            </section>
          </div>

          {/* ==========================================
              Booking and Payment Summary
          ========================================== */}

          <aside className="h-fit space-y-6 lg:sticky lg:top-24">
            {/* Property Details */}

            <section className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
              <div className="border-b border-gray-200 p-5">
                <h2 className="text-lg font-bold text-slate-900">
                  Booking Summary
                </h2>
              </div>

              <div className="p-5">
                {propertyImage && (
                  <img
                    src={propertyImage}
                    alt={propertyName}
                    className="h-48 w-full rounded-2xl object-cover"
                  />
                )}

                <h3 className="mt-4 text-xl font-bold text-slate-900">
                  {propertyName}
                </h3>

                <p className="mt-2 text-sm text-gray-500">{propertyAddress}</p>

                <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
                  <span className="text-sm text-gray-500">Property Type</span>

                  <span className="font-semibold capitalize text-slate-900">
                    {propertyType}
                  </span>
                </div>

                <div className="mt-3 flex items-center justify-between">
                  <span className="text-sm text-gray-500">Guests</span>

                  <span className="font-semibold text-slate-900">
                    {guests} {guests === 1 ? "Adult" : "Adults"}
                  </span>
                </div>

                <div className="mt-3 flex items-center justify-between">
                  <span className="text-sm text-gray-500">Duration</span>

                  <span className="font-semibold text-slate-900">3 Nights</span>
                </div>
              </div>
            </section>

            {/* Price Details */}

            <section className="rounded-3xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="text-lg font-bold text-slate-900">
                Price Breakdown
              </h2>

              <div className="mt-5 space-y-4">
                {priceDetails.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between gap-3"
                  >
                    <span className="text-sm text-gray-600">{item.label}</span>

                    <span className="font-semibold text-slate-900">
                      ₹{item.amount.toLocaleString("en-IN")}
                    </span>
                  </div>
                ))}
              </div>

              <div className="my-5 border-t border-dashed border-gray-300" />

              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm text-gray-500">Total Payable</p>

                  <h3 className="mt-1 text-3xl font-bold text-slate-900">
                    ₹{totalAmount.toLocaleString("en-IN")}
                  </h3>
                </div>

                <span className="rounded-full bg-green-100 px-3 py-2 text-xs font-semibold text-green-700">
                  All Inclusive
                </span>
              </div>
            </section>

            {/* Secure Payment Notice */}

            <div className="rounded-2xl border border-green-200 bg-green-50 p-5">
              <div className="flex items-center gap-3">
                <FaShieldHalved className="text-xl text-green-600" />

                <h3 className="font-semibold text-green-800">Secure Booking</h3>
              </div>

              <p className="mt-2 text-sm leading-6 text-green-700">
                Your payment is made to the Traveling platform. Your booking
                will remain pending until the payment reference is verified.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
