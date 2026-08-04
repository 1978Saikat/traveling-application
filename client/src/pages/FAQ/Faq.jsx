/* ==========================================================
   Faq.jsx

   Purpose:
   --------
   Displays the complete Frequently Asked Questions page.

   Displays:
   ---------
   • Page Hero
   • FAQ Categories
   • FAQ Accordions

   Components Used:
   ----------------
   • Container
   • FAQCategory

   Data Source:
   ------------
   src/data/faq.js

   Future Enhancements:
   --------------------
   • Category Navigation
   • FAQ Search
   • Popular Questions
   • Backend API Integration

========================================================== */

import SEO from "@/components/seo/SEO";
import StructuredData from "@/components/seo/StructuredData";

import Container from "@/components/common/Container";
import FAQCategory from "@/components/faq/FAQCategory";

import { faqCategories } from "@/data/faq";

export default function Faq() {
  return (
    <main className="bg-slate-50">
      <section className="py-16 md:py-20">
        <Container>
          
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
              Page Header
          ======================================= */}

          <div className="mx-auto mb-16 max-w-3xl text-center">
            <h1
              className="
                text-4xl
                font-bold
                text-slate-900

                md:text-5xl
              "
            >
              Frequently Asked Questions
            </h1>

            <p
              className="
                mt-5

                text-lg
                leading-8
                text-slate-600
              "
            >
              Find answers to the most common questions about bookings,
              payments, hotels, homestays, cancellations, refunds, cab services
              and food packages.
            </p>
          </div>

          {/* ======================================
              FAQ Categories
          ======================================= */}

          <div className="space-y-16">
            {faqCategories.map((category) => (
              <FAQCategory key={category.id} category={category} />
            ))}
          </div>
        </Container>
      </section>
    </main>
  );
}
