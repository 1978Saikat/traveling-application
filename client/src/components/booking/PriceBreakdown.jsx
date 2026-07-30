/* ==========================================================
   PriceBreakdown.jsx

   Purpose:
   --------
   Display a detailed price breakdown of the booking.

   This section helps users understand exactly
   what they are paying before proceeding
   to the payment step.

   Future Enhancements:
   --------------------
   • Dynamic pricing from API
   • Coupon discount
   • GST calculation
   • Service charges
   • Promo offers
   • Dynamic total

   Learning Notes:
   ---------------
   Currently this component uses static demo data.

   Later all prices will come from
   React Context / Booking API.

========================================================== */

export default function PriceBreakdown() {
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

          px-6
          py-5
        "
      >
        <h2
          className="
            text-1x1
            md:text-2x1
            font-bold

            text-slate-900
          "
        >
          Price Breakdown
        </h2>

        <p
          className="
            mt-1

            text-sm

            text-gray-500
          "
        >
          Here's how your total booking amount is calculated.
        </p>
      </div>

      {/* ==========================================
          Price Details
      ========================================== */}

      <div className="p-4 md:p-6">
        {/* ======================================
            Room Charges
        ======================================= */}

        <div
          className="
            flex
            items-center
            justify-between
          "
        >
          <span className="text-gray-600">Room Charges (3 Nights)</span>

          <span
            className="
              font-semibold
              text-slate-900
            "
          >
            ₹37,497
          </span>
        </div>

        {/* ======================================
            Food Charges
        ======================================= */}

        <div
          className="
            mt-5

            flex
            items-center
            justify-between
          "
        >
          <span className="text-gray-600">Food Package</span>

          <span
            className="
              font-semibold
              text-slate-900
            "
          >
            ₹799
          </span>
        </div>

        {/* ======================================
            Cab Charges
        ======================================= */}

        <div
          className="
            mt-5

            flex
            items-center
            justify-between
          "
        >
          <span className="text-gray-600">Airport Transfer</span>

          <span
            className="
              font-semibold
              text-slate-900
            "
          >
            ₹1,499
          </span>
        </div>

        {/* ======================================
            Taxes & Fees
        ======================================= */}

        <div
          className="
            mt-5

            flex
            items-center
            justify-between
          "
        >
          <span className="text-gray-600">Taxes & Fees</span>

          <span
            className="
              font-semibold
              text-slate-900
            "
          >
            ₹4,125
          </span>
        </div>

        {/* ======================================
            Divider
        ======================================= */}

        <div
          className="
            my-6

            border-t
            border-dashed
            border-gray-300
          "
        />

        {/* ======================================
            Grand Total
        ======================================= */}

        <div
          className="
            flex
            items-center
            justify-between
          "
        >
          <div>
            <p
              className="
                text-sm
                text-gray-500
              "
            >
              Total Payable
            </p>

            <h3
              className="
                mt-1

                text-3xl
                font-bold

                text-slate-900
              "
            >
              ₹43,920
            </h3>
          </div>

          <div
            className="
              rounded-full

              bg-green-100

              px-4
              py-2

              text-sm
              font-semibold

              text-green-700
            "
          >
            You Save ₹4,500
          </div>
        </div>

        {/* ======================================
            Price Information
        ======================================= */}

        <div
          className="
            mt-6

            rounded-2xl

            border
            border-sky-200

            bg-sky-50

            p-5
          "
        >
          <h4
            className="
              text-base
              font-semibold

              text-slate-900
            "
          >
            Price Information
          </h4>

          <p
            className="
              mt-2

              text-sm
              leading-6

              text-slate-600
            "
          >
            The total amount includes room charges, selected food package,
            airport transfer, taxes, and service fees. Any additional services
            requested during your stay will be charged separately by the hotel.
          </p>
        </div>

        {/* ======================================
            Secure Booking Note
        ======================================= */}

        <div
          className="
            mt-5

            rounded-2xl

            border
            border-green-200

            bg-green-50

            p-5
          "
        >
          <p
            className="
              text-sm
              leading-6

              text-green-700
            "
          >
            🔒 Your payment is secured using encrypted payment gateways. No
            hidden charges will be applied after confirmation.
          </p>
        </div>
      </div>
    </section>
  );
}
