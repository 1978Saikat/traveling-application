/* ==========================================================
   PaymentButton.jsx

   Purpose:
   --------
   Display the final payment section before the
   booking is confirmed.

   Features:
   ---------
   • Proceed to Payment button
   • Secure payment notice
   • Accepted payment methods
   • Terms acknowledgement

   Future Enhancements:
   --------------------
   • Razorpay Integration
   • Stripe Integration
   • PayPal
   • Google Pay
   • Apple Pay
   • Payment Loading State

   Learning Notes:
   ---------------
   This component currently contains only the UI.

   Later we'll connect it to the payment gateway
   and backend booking APIs.

========================================================== */

import { FaLock, FaCreditCard, FaShieldHalved } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";

export default function PaymentButton({
  propertyType,
  propertyId,
  propertySlug,
  guests,
}) {
  const navigate = useNavigate();

  const handleProceedToPayment = () => {
    try {
      // Generate a unique booking ID
      const bookingId = `BOOK-${Date.now()}`;

      // Create booking record
      const bookingRecord = {
        id: bookingId,

        propertyType,
        propertyId,
        propertySlug,
        guests,

        totalAmount: 43920,

        bookingStatus: "Payment Pending",
        paymentStatus: "Not Submitted",

        createdAt: new Date().toISOString(),
      };

      // Get existing bookings
      const existingBookings = JSON.parse(
        localStorage.getItem("travelmateBookings") || "[]",
      );

      // Validate existing storage
      if (!Array.isArray(existingBookings)) {
        throw new Error("Invalid booking storage format.");
      }

      // Save new booking
      existingBookings.push(bookingRecord);

      localStorage.setItem(
        "travelmateBookings",
        JSON.stringify(existingBookings),
      );

      // Navigate to Payment page
      navigate("/payment", {
        state: {
          propertyType,
          propertyId,
          propertySlug,
          guests,
          bookingId,
        },
      });
    } catch (error) {
      console.error("Booking creation error:", error);

      alert("Unable to create your booking. Please try again.");
    }
  };

  return (
    <section
      className="
        mt-6

        overflow-hidden

        rounded-3xl

        border
        border-gray-200

        bg-white

        shadow-sm
      "
    >
      {/* ==========================================
          Header
      ========================================== */}

      <div
        className="
          border-b
          border-gray-200

          px-4
          py-4
          md:px-6
          md:py-5
        "
      >
        <div className="flex items-center gap-3">
          <div
            className="
              flex
              h-12
              w-12
              items-center
              justify-center

              rounded-full

              bg-green-100

              text-green-600
            "
          >
            <FaCreditCard className="text-lg" />
          </div>

          <div>
            <h2
              className="
                text-1x1
                md:text-2x1
                font-bold

                text-slate-900
              "
            >
              Payment
            </h2>

            <p
              className="
                mt-1

                text-sm

                text-gray-500
              "
            >
              Complete your booking securely.
            </p>
          </div>
        </div>
      </div>

      {/* ==========================================
          Payment Section
      ========================================== */}

      <div className="p-4 md:p-6">
        {/* ======================================
            Proceed to Payment Button
        ======================================= */}

        <button
          type="button"
          onClick={handleProceedToPayment}
          className="
            flex
            w-full
            items-center
            justify-center
            gap-3

            rounded-2xl

            bg-sky-600

            px-6
            py-4

            text-lg
            font-semibold
            text-white

            transition
            duration-300

            hover:bg-sky-700
            hover:shadow-lg

            active:scale-[0.98]
          "
        >
          <FaLock className="text-base" />

          <span>Proceed to Payment</span>
        </button>

        {/* ======================================
            Secure Payment Notice
        ======================================= */}

        <div
          className="
            mt-6

            flex
            items-start
            gap-3

            rounded-2xl

            border
            border-green-200

            bg-green-50

            p-4
          "
        >
          <FaShieldHalved
            className="
              mt-1

              shrink-0

              text-green-600
            "
          />

          <div>
            <h3
              className="
                font-semibold

                text-green-700
              "
            >
              100% Secure Payment
            </h3>

            <p
              className="
                mt-1

                text-sm
                leading-6

                text-slate-600
              "
            >
              All online payments are protected with SSL encryption. Your
              personal and payment information remains completely secure.
            </p>
          </div>
        </div>

        {/* ======================================
            Accepted Payment Methods
        ======================================= */}

        <div className="mt-8">
          <h3
            className="
              text-base
              font-semibold

              text-slate-900
            "
          >
            Accepted Payment Methods
          </h3>

          <div
            className="
              mt-4

              grid
              grid-cols-2
              gap-3

              sm:grid-cols-3
            "
          >
            {["Visa", "Mastercard", "RuPay", "UPI", "Paytm", "Net Banking"].map(
              (method) => (
                <div
                  key={method}
                  className="
                  rounded-xl

                  border
                  border-gray-200

                  bg-slate-50

                  px-2
                  py-3

                  text-center

                  text-sm
                  font-medium

                  text-slate-700

                  transition

                  hover:border-sky-300
                  hover:bg-sky-50
                "
                >
                  {method}
                </div>
              ),
            )}
          </div>
        </div>

        {/* ======================================
            Terms & Conditions
        ======================================= */}

        <div
          className="
            mt-8

            rounded-2xl

            border
            border-amber-200

            bg-amber-50

            p-5
          "
        >
          <h3
            className="
              font-semibold

              text-slate-900
            "
          >
            Before You Continue
          </h3>

          <p
            className="
              mt-2

              text-sm
              leading-6

              text-slate-600
            "
          >
            By clicking
            <span className="font-semibold"> "Proceed to Payment"</span>, you
            agree to our Terms & Conditions, Privacy Policy, Cancellation
            Policy, and Hotel Booking Rules.
          </p>
        </div>

        {/* ======================================
            Booking Guarantee
        ======================================= */}

        <div
          className="
            mt-6

            rounded-2xl

            bg-slate-100

            p-5

            text-center
          "
        >
          <h3
            className="
              text-lg
              font-bold

              text-slate-900
            "
          >
            Book with Confidence
          </h3>

          <p
            className="
              mt-2

              text-sm
              leading-6

              text-slate-600
            "
          >
            ✔ Best Price Guarantee
            <br />
            ✔ Instant Booking Confirmation
            <br />
            ✔ Secure Online Payment
            <br />✔ 24×7 Customer Support
          </p>
        </div>
      </div>
    </section>
  );
}
