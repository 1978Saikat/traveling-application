/* ==========================================================
   CouponCard.jsx

   Purpose:
   --------
   Allow users to apply promotional coupon codes
   before completing the booking.

   Features:
   ---------
   • Coupon input
   • Apply button
   • Available offers
   • Future backend validation

   Future Enhancements:
   --------------------
   • API coupon validation
   • Expiry date check
   • User-specific coupons
   • Cashback offers

   Learning Notes:
   ---------------
   This component currently provides only the UI.

   Later we will connect the Apply button
   with backend APIs.

========================================================== */

import { FaTags } from "react-icons/fa6";

export default function CouponCard() {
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

              bg-orange-100

              text-orange-600
            "
          >
            <FaTags className="text-lg" />
          </div>

          <div>
            <h2
              className="
                text-1xl
                md:text-2xl
                font-bold

                text-slate-900
              "
            >
              Promo Code
            </h2>

            <p
              className="
                mt-1

                text-sm

                text-gray-500
              "
            >
              Apply a coupon to save more on your booking.
            </p>
          </div>
        </div>
      </div>

      {/* ==========================================
          Coupon Form
      ========================================== */}

      <div className="p-4 md:p-6">
        {/* ======================================
            Coupon Input
        ======================================= */}

        <label
          htmlFor="coupon"
          className="
            mb-2
            block

            font-medium

            text-slate-700
          "
        >
          Enter Promo Code
        </label>

        <div
          className="
            flex
            flex-col
            gap-3

            sm:flex-row
          "
        >
          <input
            id="coupon"
            type="text"
            placeholder="Example: FIRSTSTAY10"
            className="
              flex-1

              rounded-xl

              border
              border-gray-300

              px-4
              py-3

              outline-none

              transition

              focus:border-orange-500
              focus:ring-4
              focus:ring-orange-100
            "
          />

          <button
            type="button"
            className="
              rounded-xl

              bg-orange-500

              px-6
              py-3

              font-semibold
              text-white

              transition
              duration-300

              hover:bg-orange-600
              hover:shadow-lg
            "
          >
            Apply
          </button>
        </div>

        {/* ======================================
            Available Offers
        ======================================= */}

        <div
          className="
            mt-8

            rounded-2xl

            border
            border-orange-200

            bg-orange-50

            p-5
          "
        >
          <h3
            className="
              text-1x1
              md:text-2x1
              font-semibold

              text-slate-900
            "
          >
            Available Offers
          </h3>

          <div className="mt-5 space-y-4">
            {/* Offer 1 */}

            <div
              className="
                rounded-xl

                border
                border-orange-200

                bg-white

                p-4
              "
            >
              <div className="flex items-center justify-between">
                <h4
                  className="
                    font-semibold

                    text-orange-600
                  "
                >
                  FIRSTSTAY10
                </h4>

                <span
                  className="
                    rounded-full

                    bg-green-100

                    px-3
                    py-1

                    text-xs
                    font-semibold

                    text-green-700
                  "
                >
                  Save 10%
                </span>
              </div>

              <p
                className="
                  mt-2

                  text-sm

                  leading-6

                  text-slate-600
                "
              >
                Get 10% off on your first hotel booking.
              </p>
            </div>

            {/* Offer 2 */}

            <div
              className="
                rounded-xl

                border
                border-orange-200

                bg-white

                p-4
              "
            >
              <div className="flex items-center justify-between">
                <h4
                  className="
                    font-semibold

                    text-orange-600
                  "
                >
                  SUMMER500
                </h4>

                <span
                  className="
                    rounded-full

                    bg-green-100

                    px-3
                    py-1

                    text-xs
                    font-semibold

                    text-green-700
                  "
                >
                  ₹500 OFF
                </span>
              </div>

              <p
                className="
                  mt-2

                  text-sm

                  leading-6

                  text-slate-600
                "
              >
                Flat ₹500 discount on bookings above ₹10,000.
              </p>
            </div>

            {/* Offer 3 */}

            <div
              className="
                rounded-xl

                border
                border-orange-200

                bg-white

                p-4
              "
            >
              <div className="flex items-center justify-between">
                <h4
                  className="
                    font-semibold

                    text-orange-600
                  "
                >
                  FREECAB
                </h4>

                <span
                  className="
                    rounded-full

                    bg-green-100

                    px-3
                    py-1

                    text-xs
                    font-semibold

                    text-green-700
                  "
                >
                  Free Cab
                </span>
              </div>

              <p
                className="
                  mt-2

                  text-sm

                  leading-6

                  text-slate-600
                "
              >
                Complimentary airport pickup with selected hotels.
              </p>
            </div>
          </div>
        </div>

        {/* ======================================
            Information Card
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
              font-semibold

              text-slate-900
            "
          >
            Coupon Information
          </h4>

          <p
            className="
              mt-2

              text-sm
              leading-6

              text-slate-600
            "
          >
            Only one coupon can be applied per booking. Discounts will
            automatically appear in the Price Breakdown after successful
            validation.
          </p>
        </div>
      </div>
    </section>
  );
}
