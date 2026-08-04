/* ==========================================================
   TermsAndConditions.jsx

   Purpose:
   --------
   Displays the Terms & Conditions page.

========================================================== */

import SEO from "@/components/seo/SEO";
import StructuredData from "@/components/seo/StructuredData";

import Container from "@/components/common/Container";
import { termsAndConditions } from "@/data/terms-and-conditions";

export default function TermsAndConditions() {
  return (
    <main className="bg-slate-50 py-16">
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
      <Container>
        <div
          className="
            mx-auto
            max-w-5xl

            rounded-3xl

            bg-white

            p-8
            md:p-12

            shadow-sm
          "
        >
          <h1
            className="
              text-4xl
              font-bold

              text-slate-900
            "
          >
            {termsAndConditions.title}
          </h1>

          <p className="mt-3 text-sm text-slate-500">
            Last Updated: {termsAndConditions.lastUpdated}
          </p>

          <p
            className="
              mt-8

              leading-8

              text-slate-600
            "
          >
            {termsAndConditions.introduction}
          </p>

          <div className="mt-12 space-y-10">
            {termsAndConditions.sections.map((section) => (
              <section key={section.id}>
                <h2
                  className="
                    text-2xl
                    font-semibold

                    text-slate-900
                  "
                >
                  {section.title}
                </h2>

                <ul
                  className="
                    mt-5

                    list-disc

                    space-y-3

                    pl-6

                    leading-7

                    text-slate-600
                  "
                >
                  {section.content.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </Container>
    </main>
  );
}
