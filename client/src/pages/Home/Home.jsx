/* ============================================================
   PAGE : Home

   PURPOSE
   ------------------------------------------------------------
   Landing page of the Travel Application.

   SECTION ORDER

   1. Hero
   2. Featured Destinations
   3. Offer Banner
   4. Why Choose Us
   5. Testimonials
============================================================ */

import SEO from "@/components/seo/SEO";
import StructuredData from "@/components/seo/StructuredData";

import Hero from "../../components/home/Hero";
import FeaturedDestinations from "../../components/home/FeaturedDestinations";
import OfferBanner from "../../components/home/OfferBanner";
import WhyChooseUs from "../../components/home/WhyChooseUs";
import Testimonials from "../../components/home/Testimonials";

export default function Home() {
  return (
    <>
      <SEO
        title="Home"
        description="Discover hotels, homestays, cab services and food packages across India with TravelMate."
        keywords={[
          "TravelMate",
          "Hotels",
          "Homestays",
          "Travel Booking",
          "Cab Services",
          "Food Packages",
          "India Tourism",
        ]}
        canonical="/"
      />

      <StructuredData />

      <Hero />

      <FeaturedDestinations />

      <OfferBanner />

      <WhyChooseUs />

      <Testimonials />
    </>
  );
}
