/* ============================================================
   COMPONENT : OfferBanner

   PURPOSE
   ------------------------------------------------------------
   Displays a promotional banner on the Home page.

   POSITION

   Featured Destinations
          ↓
      Offer Banner
          ↓
     Why Choose Us

   IMAGE

   src/assets/images/offer-banner/

   NOTE

   Uses one responsive image for every viewport.

============================================================ */

import { Link } from "react-router-dom";

import offerBanner from "@/assets/images/offer-banner/offerbanner-01.png";

export default function OfferBanner() {
  return (
    <section
      className="
        bg-white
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
        <Link
          to="/booking"
          className="
            block

            overflow-hidden

            rounded-3xl

            shadow-md
            hover:shadow-xl

            transition-all
            duration-300
          "
        >
          <img
            src={offerBanner}
            alt="Special Hotel Offers"
            className="
              w-full

              object-cover

              transition-transform
              duration-500

              hover:scale-[1.02]
            "
            loading="lazy"
          />
        </Link>
      </div>
    </section>
  );
}
