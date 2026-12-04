import { useLocation } from "react-router-dom";

import hotels from "@/data/hotels";
import homestays from "@/data/homestays";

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

import Breadcrumbs from "@/components/seo/Breadcrumbs";

export default function Booking() {

  const location = useLocation();

  const bookingState = location.state || {};

  const { propertyType, propertyId, propertySlug, guests = 2 } = bookingState;

  const propertyList = propertyType === "hotel" ? hotels : homestays;

  const selectedProperty = propertyList.find(
    (property) => property.id === propertyId || property.slug === propertySlug,
  );
  
  /*
  ==========================================================
  BREADCRUMBS
  ==========================================================
  */

  const breadcrumbs = [
    {
      name: "Home",
      url: "/",
    },
    {
      name: "Booking",
      url: "/booking",
    },
  ];

  return (
    <>
      {/* ==================================================
          BREADCRUMB
      ================================================== */}

      <section className="border-b border-gray-200 bg-white">
        <div
          className="
            mx-auto
            max-w-7xl
            px-4
            py-4
            sm:px-6
            lg:px-8
          "
        >
          <Breadcrumbs items={breadcrumbs} />
        </div>
      </section>

      {/* ==================================================
          BOOKING PAGE
      ================================================== */}

      <section
        className="
          bg-slate-50
          py-8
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
              PAGE HEADING
          ============================================== */}

          <div className="mb-8 md:mb-10">
            <h1
              className="
                text-2xl
                font-bold
                text-slate-900
                md:text-4xl
              "
            >
              Complete Your Booking
            </h1>

            <p className="mt-3 text-gray-600">
              Just a few more details and your dream vacation will be confirmed.
            </p>
          </div>

          {/* ==============================================
              BOOKING PROGRESS
          ============================================== */}

          <BookingProgress />

          {/* ==============================================
              MAIN BOOKING LAYOUT
          ============================================== */}

          <div
            className="
              mt-8
              grid
              gap-8
              lg:grid-cols-[2fr_1fr]
            "
          >
            {/* ==========================================
                LEFT COLUMN
            ========================================== */}

            <div className="space-y-8">
              <GuestDetailsForm />

              <FoodAddons />

              <CabSelection />

              <SpecialRequest />

              <HelpfulInformation />
            </div>

            {/* ==========================================
                RIGHT COLUMN
                STICKY BOOKING SUMMARY
            ========================================== */}

            <aside
              className="
                h-fit
                space-y-6
                lg:sticky
                lg:top-24
              "
            >
              <BookingSummary property={selectedProperty} guests={guests} />

              <PriceBreakdown />

              <CouponCard />

              <PaymentButton
                propertyType={propertyType}
                propertyId={propertyId}
                propertySlug={propertySlug}
                guests={guests}
              />
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
