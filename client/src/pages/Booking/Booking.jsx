/* ==========================================================
   Booking.jsx

   Purpose:
   --------
   This is the main Booking Page.

   Responsibilities:
   -----------------
   • Display Breadcrumb
   • Display Booking Progress
   • Show Guest Information Form
   • Show Food Add-ons
   • Show Cab Booking
   • Show Special Requests
   • Display Booking Summary
   • Display Price Breakdown
   • Display Coupon Section
   • Display Payment Button

   Note:
   -----
   This page only manages the layout.

   Every section is built as an independent component,
   making the project scalable and easy to maintain.

========================================================== */

import Breadcrumb from "@/components/common/Breadcrumb";

import BookingProgress from "@/components/booking/BookingProgress";
import GuestDetailsForm from "@/components/booking/GuestDetailsForm";
import FoodAddons from "@/components/booking/FoodAddons";
import CabSelection from "@/components/booking/CabSelection";
import SpecialRequest from "@/components/booking/SpecialRequest";

import BookingSummary from "@/components/booking/BookingSummary";
import PriceBreakdown from "@/components/booking/PriceBreakdown";
import CouponCard from "@/components/booking/CouponCard";
import PaymentButton from "@/components/booking/PaymentButton";
import HelpfulInformation from "@/components/booking/HelpfulInformation";


export default function Booking() {
  return (
    <>
      {/* ======================================================
          Breadcrumb
      ======================================================= */}

      <Breadcrumb />

      {/* ======================================================
          Booking Page
      ======================================================= */}

      <section
        className="
          bg-slate-50
          py-4
          md:py-12
        "
      >
        <div
          className="
            mx-auto
            max-w-7xl

            px-4
            sm:px-6
            lg:px-8
          "
        >
          {/* ==============================================
              Page Heading
          ============================================== */}

          <div className="mb-5 md:mb-10">
            <h1
              className="
                text-2xl
                md:text-4xl
                font-bold
                text-slate-900
              "
            >
              Complete Your Booking
            </h1>

            <p
              className="
                mt-3
                text-gray-600
              "
            >
              Just a few more details and your dream vacation will be confirmed.
            </p>
          </div>

          {/* ==============================================
              Booking Progress
          ============================================== */}

          <BookingProgress />

          {/* ==============================================
              Main Booking Layout

              Desktop:
              ----------
              Left  = Forms

              Right = Booking Summary

              Mobile:
              ---------
              Single Column
          ============================================== */}

          <div
            className="
              mt-5
              md:mt-10

              grid
              gap-4
              md:gap-8

              lg:grid-cols-[2fr_1fr]
            "
          >
            {/* ==========================================
                LEFT COLUMN
            ========================================== */}

            <div
              className="
                space-y-8
              "
            >
              <GuestDetailsForm />

              <FoodAddons />

              <CabSelection />

              <SpecialRequest />

              <HelpfulInformation />
            </div>

            {/* ==========================================
                RIGHT COLUMN

                Sticky Sidebar
            ========================================== */}

            <aside
              className="
                space-y-6

                lg:sticky
                lg:top-24

                h-fit
              "
            >
              <BookingSummary />

              <PriceBreakdown />

              <CouponCard />

              <PaymentButton />
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
