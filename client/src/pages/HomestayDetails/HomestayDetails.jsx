import { useParams } from "react-router-dom";

/* ==========================================================
   SEO
========================================================== */

import SEO from "@/components/seo/SEO";
import StructuredData from "@/components/seo/StructuredData";

/* ==========================================================
   HOMESTAY DATA

   homestays.js is the SINGLE source of truth.
========================================================== */

import homestays from "@/data/homestays";

/* ==========================================================
   COMMON COMPONENTS
========================================================== */

import NotFound from "@/pages/NotFound/NotFound";
import Breadcrumbs from "@/components/seo/Breadcrumbs";

/* ==========================================================
   HOMESTAY DETAILS COMPONENTS
========================================================== */

import HomestayGallery from "@/components/homestayDetails/HomestayGallery";
import HomestayInfo from "@/components/homestayDetails/HomestayInfo";
import BookingCard from "@/components/homestayDetails/BookingCard";
import Amenities from "@/components/homestayDetails/Amenities";
import AboutHomestay from "@/components/homestayDetails/AboutHomestay";
import RoomDetails from "@/components/homestayDetails/RoomDetails";
import ReviewSection from "@/components/homestayDetails/ReviewSection";
import NearbyPlaces from "@/components/homestayDetails/NearbyPlaces";
import HomestayMap from "@/components/homestayDetails/HomestayMap";
import SimilarHomestays from "@/components/homestayDetails/SimilarHomestays";

/* ==========================================================
   HOMESTAY DETAILS PAGE
========================================================== */

export default function HomestayDetails() {
  /* ========================================================
     GET SLUG FROM URL

     Example:
       /homestays/himalayan-family-homestay
       /homestays/green-valley-farmstay
  ======================================================== */

  const { slug } = useParams();

  /* ========================================================
     FIND CURRENT HOMESTAY

     homestays.js is the single source of truth.
  ======================================================== */

  const homestay = homestays.find((item) => item.slug === slug);

  /* ========================================================
     INVALID HOMESTAY
  ======================================================== */

  if (!homestay) {
    return <NotFound />;
  }

  /* ========================================================
     SEO
  ======================================================== */

  const seoTitle = homestay.metaTitle || `${homestay.name} | TravelMate`;

  const seoDescription =
    homestay.metaDescription ||
    homestay.shortDescription ||
    homestay.description ||
    `Book ${homestay.name} with TravelMate.`;

  /* ========================================================
     CANONICAL URL

     Detail pages use slug-based URLs.
  ======================================================== */

  const canonicalUrl = `${window.location.origin}/homestays/${homestay.slug}`;

  /* ========================================================
     BREADCRUMBS
  ======================================================== */

  const breadcrumbs = [
    {
      name: "Home",
      url: "/",
    },

    {
      name: "Homestays",
      url: "/homestays",
    },

    {
      name: homestay.location?.city || "Location",
      url: "/homestays",
    },

    {
      name: homestay.name,
      url: `/homestays/${homestay.slug}`,
    },
  ];

  /* ========================================================
     STRUCTURED DATA
  ======================================================== */

  const structuredData = {
    "@context": "https://schema.org",

    "@type": "LodgingBusiness",

    name: homestay.name,

    description: homestay.description || homestay.shortDescription || "",

    url: canonicalUrl,

    image: homestay.gallery || [],

    address: {
      "@type": "PostalAddress",

      streetAddress: homestay.location?.address || "",

      addressLocality: homestay.location?.city || "",

      addressRegion: homestay.location?.state || "",

      postalCode: homestay.location?.pincode || "",

      addressCountry: homestay.location?.country || "India",
    },

    ...(homestay.rating
      ? {
          aggregateRating: {
            "@type": "AggregateRating",

            ratingValue: homestay.rating.score ?? 0,

            reviewCount: homestay.rating.reviews ?? 0,

            bestRating: 5,

            worstRating: 1,
          },
        }
      : {}),
  };

  /* ========================================================
     RENDER
  ======================================================== */

  return (
    <>
      {/* ==================================================
          SEO
      ================================================== */}

      <SEO
        title={seoTitle}
        description={seoDescription}
        keywords={[
          homestay.name,
          homestay.type,
          homestay.location?.city,
          homestay.location?.state,
          "TravelMate",
          "Homestay Booking",
          "Homestays in India",
          "Travel Booking",
        ].filter(Boolean)}
        canonical={canonicalUrl}
      />

      <StructuredData type="Hotel" data={structuredData} />

      {/* ==================================================
          BREADCRUMBS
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
          HOMESTAY GALLERY
      ================================================== */}

      <section
        className="
          mx-auto
          max-w-7xl
          px-4
          pt-8
          sm:px-6
          lg:px-8
        "
      >
        <HomestayGallery images={homestay.gallery || []} />
      </section>

      {/* ==================================================
          MAIN CONTENT
      ================================================== */}

      <section
        className="
          mx-auto
          max-w-7xl
          px-4
          py-10
          sm:px-6
          lg:px-8
        "
      >
        <div
          className="
            grid
            gap-8
            lg:grid-cols-[minmax(0,1fr)_380px]
          "
        >
          {/* ==============================================
              LEFT CONTENT
          ============================================== */}

          <div className="space-y-8">
            <HomestayInfo homestay={homestay} />

            <Amenities amenities={homestay.amenities || []} />

            <AboutHomestay homestay={homestay} />

            <ReviewSection homestay={homestay} />

            <NearbyPlaces homestay={homestay} />

            <HomestayMap homestay={homestay} />

            {/* <SimilarHomestays
              homestays={homestays.filter(
                (item) => item.slug !== homestay.slug,
              )}
            /> */}
          </div>

          {/* ==============================================
              BOOKING SIDEBAR
          ============================================== */}

          <aside
            className="
              lg:sticky
              lg:top-24
              lg:self-start
            "
          >
            <BookingCard homestay={homestay} />
          </aside>
        </div>
      </section>
    </>
  );
}
