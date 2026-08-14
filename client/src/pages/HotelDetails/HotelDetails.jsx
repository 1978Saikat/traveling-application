import { useParams } from "react-router-dom";

/* ==========================================================
   SEO COMPONENTS
========================================================== */

import SEO from "@/components/seo/SEO";
import StructuredData from "@/components/seo/StructuredData";

/* ==========================================================
   HOTEL DATA

   hotels.js is the SINGLE source of truth for hotel data.

   hotelDetails.js has been deleted.
========================================================== */

import hotels from "@/data/hotels";

/* ==========================================================
   COMMON COMPONENTS
========================================================== */

import NotFound from "@/pages/NotFound/NotFound";
import Breadcrumbs from "@/components/seo/Breadcrumbs";

/* ==========================================================
   HOTEL DETAILS COMPONENTS
========================================================== */

import HotelGallery from "@/components/hotelDetails/HotelGallery";
import HotelInfo from "@/components/hotelDetails/HotelInfo";
import BookingCard from "@/components/hotelDetails/BookingCard";
import Amenities from "@/components/hotelDetails/Amenities";
import AboutHotel from "@/components/hotelDetails/AboutHotel";
import RoomList from "@/components/hotelDetails/RoomList";
import ReviewSection from "@/components/hotelDetails/ReviewSection";
import NearbyPlaces from "@/components/hotelDetails/NearbyPlaces";
import HotelMap from "@/components/hotelDetails/HotelMap";
import SimilarHotels from "@/components/hotelDetails/SimilarHotels";

/* ==========================================================
   HOTEL DETAILS PAGE
========================================================== */

export default function HotelDetails() {
  /* ========================================================
     GET HOTEL ID FROM URL

     Examples:
     /hotel/1
     /hotel/2
     /hotel/3
  ======================================================== */

  const { slug } = useParams();

  /* ========================================================
     FIND CURRENT HOTEL

     The hotel is retrieved directly from hotels.js.

     There is no separate hotelDetails.js file.
  ======================================================== */

  const hotel = hotels.find((item) => item.slug === slug);

  /* ========================================================
     HANDLE INVALID HOTEL ID

     Example:
     /hotel/999

     If no matching hotel exists, show the NotFound page.
  ======================================================== */

  if (!hotel) {
    return <NotFound />;
  }

  /* ========================================================
     SEO DATA
  ======================================================== */

  const seoTitle = hotel.metaTitle || `${hotel.name} | TravelMate`;

  const seoDescription =
    hotel.metaDescription || hotel.shortDescription || hotel.description;

  /* ========================================================
     BREADCRUMBS

     IMPORTANT:
     Breadcrumbs.jsx now expects:

     {
       name: "...",
       url: "..."
     }

     The previous version used:
     {
       label: "...",
       href: "..."
     }

     Using name/url keeps this page consistent with
     the shared Breadcrumbs component.
  ======================================================== */

  const breadcrumbData = [
    {
      name: "Home",
      url: "/",
    },

    {
      name: "Hotels",
      url: "/hotels",
    },

    {
      name: `${hotel.location.city}, ${hotel.location.state}`,
      url: "/homestay",
    },

    {
      name: hotel.name,
      url: `/hotels/${hotel.slug}`,
    },
  ];

  /* ========================================================
     STRUCTURED DATA

     Uses the current hotel object from hotels.js.

     No hotel information comes from another data file.
  ======================================================== */

  const structuredData = {
    "@context": "https://schema.org",

    "@type": "Hotel",

    name: hotel.name,

    description: hotel.description,

    url: hotel.canonical,

    image: hotel.images,

    address: {
      "@type": "PostalAddress",

      streetAddress: hotel.location.address,

      addressLocality: hotel.location.city,

      addressRegion: hotel.location.state,

      addressCountry: hotel.location.country,
    },

    starRating: {
      "@type": "Rating",

      ratingValue: hotel.rating.score,

      bestRating: 10,
    },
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
          hotel.name,
          hotel.category,
          hotel.type,
          hotel.location.city,
          hotel.location.state,
          "TravelMate",
          "Hotel Booking",
          "Travel Booking",
        ]}
        canonical={hotel.canonical}
      />

      <StructuredData data={structuredData} />

      {/* ==================================================
          BREADCRUMBS

          Breadcrumbs.jsx already provides:
          - max-width
          - horizontal padding
          - responsive spacing

          Therefore we do not wrap it inside another
          max-w-7xl container here.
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
      <Breadcrumbs items={breadcrumbData} />
      </div>
      </section>

      {/* ==================================================
          HOTEL GALLERY

          `images` is the canonical hotel image array.

          The same image array can safely be used by
          HotelGallery.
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
        <HotelGallery images={hotel.images} />
      </section>

      {/* ==================================================
          MAIN HOTEL CONTENT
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
            {/* --------------------------------------------
                Hotel Information
            -------------------------------------------- */}

            <HotelInfo hotel={hotel} />

            {/* --------------------------------------------
                Amenities
            -------------------------------------------- */}

            <Amenities amenities={hotel.amenities} />

            {/* --------------------------------------------
                About Hotel
            -------------------------------------------- */}

            <AboutHotel about={hotel.about} />

            {/* --------------------------------------------
                Room Types
            -------------------------------------------- */}

            <RoomList rooms={hotel.roomTypes} />

            {/* --------------------------------------------
                Guest Reviews
            -------------------------------------------- */}

            <ReviewSection
              hotel={hotel}
              summary={hotel.reviewSummary}
              reviews={hotel.reviews}
            />

            {/* --------------------------------------------
                Nearby Places
            -------------------------------------------- */}

            <NearbyPlaces nearbyPlaces={hotel.nearbyPlaces} />

            {/* --------------------------------------------
                Hotel Map
            -------------------------------------------- */}

            <HotelMap map={hotel.map} />

            {/* --------------------------------------------
                Similar Hotels
            -------------------------------------------- */}

            {/* <SimilarHotels hotels={hotel.similarHotels} /> */}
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
            <BookingCard hotel={hotel} />
          </aside>
        </div>
      </section>
    </>
  );
}
