/* ==========================================================
   About.jsx

   Purpose:
   --------
   Main About Us page.

   Displays:
   • Hero
   • Company Story
   • Services
   • Journey Timeline
   • Service Locations
   • Image Gallery
   • Why Choose Us
   • Call To Action

   Future Enhancements:
   --------------------
   • Backend Integration
   • SEO Metadata
   • Analytics
   • Dynamic Content

========================================================== */

import SEO from "@/components/seo/SEO";
import StructuredData from "@/components/seo/StructuredData";

import AboutHero from "@/components/about/AboutHero";
import AboutStory from "@/components/about/AboutStory";
import AboutServices from "@/components/about/AboutServices";
import JourneyTimeline from "@/components/about/JourneyTimeline";
import ServiceLocations from "@/components/about/ServiceLocations";
import ImageGallery from "@/components/about/ImageGallery";
import WhyChooseUs from "@/components/about/WhyChooseUs";
import AboutCTA from "@/components/about/AboutCTA";

export default function About() {
  return (
    <main className="bg-slate-50">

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
        
      {/* ======================================
          Hero Section
      ======================================= */}

      <AboutHero />

      {/* ======================================
          Our Story
      ======================================= */}

      <AboutStory />

      {/* ======================================
          Services
      ======================================= */}

      <AboutServices />

      {/* ======================================
          Journey Timeline
      ======================================= */}

      <JourneyTimeline />

      {/* ======================================
          Service Locations
      ======================================= */}

      <ServiceLocations />

      {/* ======================================
          Gallery
      ======================================= */}

      <ImageGallery />

      {/* ======================================
          Why Choose Us
      ======================================= */}

      <WhyChooseUs />

      {/* ======================================
          Call To Action
      ======================================= */}

      <AboutCTA />
    </main>
  );
}
