/* ==========================================================
   Contact.jsx

   Purpose:
   --------
   Main Contact page for TravelMate.

   Page Sections:
   --------------
   • Hero
   • Contact Information
   • Contact Form
   • Business Hours
   • Office Location
   • FAQ Preview

   Learning Notes:
   ---------------
   This page simply arranges reusable components.

========================================================== */

import SEO from "@/components/seo/SEO";
import StructuredData from "@/components/seo/StructuredData";

import Container from "@/components/common/Container";

import ContactHero from "@/components/contact/ContactHero";
import ContactInformation from "@/components/contact/ContactInformation";
import ContactForm from "@/components/contact/ContactForm";
import BusinessHours from "@/components/contact/BusinessHours";
import OfficeLocation from "@/components/contact/OfficeLocation";
import FAQPreview from "@/components/contact/FAQPreview";

export default function Contact() {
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
      <section className="py-10 md:py-14">
        <Container>
          <ContactHero />
        </Container>
      </section>
      {/* ======================================
          Contact Information + Contact Form
      ======================================= */}
      <section className="pb-10">
        <Container>
          <div
            className="
              grid
              gap-8
              

              lg:grid-cols-[420px_1fr]
            "
          >
            <ContactInformation />

            <ContactForm />
          </div>
        </Container>
      </section>
      {/* ======================================
          Business Hours + Office Location
      ======================================= */}
      <section className="pb-10">
        <Container>
          <div
            className="
              grid
              gap-8

              lg:grid-cols-2
            "
          >
            <BusinessHours />

            <OfficeLocation />
          </div>
        </Container>
      </section>
      {/* ======================================
          FAQ Preview
      ======================================= */}
      hidden
      <section className="pb-16 hidden">
        <Container>
          <FAQPreview />
        </Container>
      </section>
    </main>
  );
}
