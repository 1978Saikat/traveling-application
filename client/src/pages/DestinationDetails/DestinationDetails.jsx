import { useParams } from "react-router-dom";
import { FaMapMarkerAlt, FaStar, FaClock } from "react-icons/fa";

import { destinations } from "@/data/destinations";

import SEO from "@/components/seo/SEO";
import CanonicalUrl from "@/components/seo/CanonicalUrl";
import StructuredData from "@/components/seo/StructuredData";
import Breadcrumbs from "@/components/seo/Breadcrumbs";

import NotFound from "@/pages/NotFound/NotFound";

export default function DestinationDetails() {
  /* ==========================================================
     GET DESTINATION SLUG
  ========================================================== */

  const { slug } = useParams();

  /* ==========================================================
     FIND DESTINATION

     destination.js is the single source of truth.
  ========================================================== */

  const destination = destinations.find((item) => item.slug === slug);

  /* ==========================================================
     HANDLE INVALID DESTINATION
  ========================================================== */

  if (!destination) {
    return <NotFound />;
  }

  /* ==========================================================
     SEO
  ========================================================== */

  const seoTitle = `${destination.name} | TravelMate`;

  const seoDescription =
    destination.description ||
    `Explore ${destination.name} with TravelMate. Discover beautiful places, local experiences and memorable travel opportunities.`;

  const canonicalUrl = `${window.location.origin}/destinations/${destination.slug}`;

  /* ==========================================================
     BREADCRUMBS

     Uses the shared SEO Breadcrumbs component.
  ========================================================== */

  const breadcrumbs = [
    {
      name: "Home",
      url: "/",
    },
    {
      name: "Destinations",
      url: "/",
    },
    {
      name: destination.name,
    },
  ];

  /* ==========================================================
     STRUCTURED DATA
  ========================================================== */

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "TouristDestination",

    name: destination.name,

    description: seoDescription,

    url: canonicalUrl,

    image: destination.thumbnail,

    address: {
      "@type": "PostalAddress",
      addressCountry: destination.country,
    },

    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: destination.rating,
      bestRating: 5,
    },
  };

  /* ==========================================================
     RENDER
  ========================================================== */

  return (
    <>
      {/* ======================================================
          SEO
      ====================================================== */}

      <SEO
        title={seoTitle}
        description={seoDescription}
        keywords={[
          destination.name,
          destination.country,
          "TravelMate",
          "Travel Destination",
          "Destination Guide",
        ]}
        canonical={canonicalUrl}
        image={destination.thumbnail}
      />

      <CanonicalUrl url={canonicalUrl} />

      <StructuredData data={structuredData} />

      {/* ======================================================
          BREADCRUMB
      ====================================================== */}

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

      {/* ======================================================
          HERO IMAGE
      ====================================================== */}

      <section className="bg-slate-50">
        <div
          className="
            mx-auto
            max-w-7xl
            px-4
            py-8
            sm:px-6
            lg:px-8
          "
        >
          <div
            className="
              relative
              h-[320px]
              overflow-hidden
              rounded-3xl

              sm:h-[420px]
              lg:h-[500px]
            "
          >
            <img
              src={destination.thumbnail}
              alt={`${destination.name} destination`}
              className="
                h-full
                w-full
                object-cover
              "
            />

            {/* Image Overlay */}

            <div
              className="
                absolute
                inset-0
                bg-gradient-to-t
                from-black/70
                via-black/20
                to-transparent
              "
            />

            {/* Destination Name */}

            <div
              className="
                absolute
                bottom-0
                left-0
                right-0
                p-6
                sm:p-10
              "
            >
              <div
                className="
                  flex
                  flex-wrap
                  items-center
                  gap-3
                  text-white
                "
              >
                <span className="flex items-center gap-2">
                  <FaMapMarkerAlt />
                  {destination.country}
                </span>

                <span className="text-white/60">•</span>

                <span className="flex items-center gap-2">
                  <FaStar className="text-yellow-400" />
                  {destination.rating}
                </span>
              </div>

              <h1
                className="
                  mt-3
                  text-4xl
                  font-bold
                  text-white

                  sm:text-5xl
                  lg:text-6xl
                "
              >
                {destination.name}
              </h1>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================
          DESTINATION INFORMATION
      ====================================================== */}

      <main className="bg-white">
        <div
          className="
            mx-auto
            max-w-7xl
            px-4
            py-12

            sm:px-6
            lg:px-8
          "
        >
          <div
            className="
              grid
              gap-10

              lg:grid-cols-[minmax(0,1fr)_360px]
            "
          >
            {/* ==================================================
                MAIN CONTENT
            ================================================== */}

            <article>
              {/* Heading */}

              <p
                className="
                  text-sm
                  font-semibold
                  uppercase
                  tracking-wider
                  text-sky-600
                "
              >
                Explore the destination
              </p>

              <h2
                className="
                  mt-3
                  text-3xl
                  font-bold
                  text-slate-900

                  sm:text-4xl
                "
              >
                Discover {destination.name}
              </h2>

              {/* Description */}

              <p
                className="
                  mt-6
                  max-w-3xl
                  text-lg
                  leading-8
                  text-slate-600
                "
              >
                {destination.description}
              </p>

              {/* Destination Details */}

              <div
                className="
                  mt-10
                  grid
                  gap-4

                  sm:grid-cols-3
                "
              >
                {/* Rating */}

                <div
                  className="
                    rounded-2xl
                    border
                    border-slate-200
                    bg-slate-50
                    p-5
                  "
                >
                  <div className="flex items-center gap-2">
                    <FaStar className="text-yellow-500" />

                    <span className="text-sm text-slate-500">Rating</span>
                  </div>

                  <p
                    className="
                      mt-2
                      text-2xl
                      font-bold
                      text-slate-900
                    "
                  >
                    {destination.rating}
                  </p>
                </div>

                {/* Duration */}

                <div
                  className="
                    rounded-2xl
                    border
                    border-slate-200
                    bg-slate-50
                    p-5
                  "
                >
                  <div className="flex items-center gap-2">
                    <FaClock className="text-sky-600" />

                    <span className="text-sm text-slate-500">Duration</span>
                  </div>

                  <p
                    className="
                      mt-2
                      text-2xl
                      font-bold
                      text-slate-900
                    "
                  >
                    {destination.duration}
                  </p>
                </div>

                {/* Country */}

                <div
                  className="
                    rounded-2xl
                    border
                    border-slate-200
                    bg-slate-50
                    p-5
                  "
                >
                  <div className="flex items-center gap-2">
                    <FaMapMarkerAlt className="text-sky-600" />

                    <span className="text-sm text-slate-500">Location</span>
                  </div>

                  <p
                    className="
                      mt-2
                      text-2xl
                      font-bold
                      text-slate-900
                    "
                  >
                    {destination.country}
                  </p>
                </div>
              </div>
            </article>

            {/* ==================================================
                BOOKING / PACKAGE CARD
            ================================================== */}

            <aside
              className="
                h-fit

                rounded-3xl
                border
                border-slate-200

                bg-white

                p-6

                shadow-lg

                lg:sticky
                lg:top-24
              "
            >
              <p className="text-sm text-slate-500">Starting from</p>

              <div className="mt-2">
                <span
                  className="
                    text-4xl
                    font-bold
                    text-sky-600
                  "
                >
                  {destination.price}
                </span>
              </div>

              <p className="mt-1 text-sm text-slate-500">per person</p>

              {/* Duration */}

              <div
                className="
                  mt-6
                  flex
                  items-center
                  justify-between
                  border-t
                  border-slate-200
                  pt-5
                "
              >
                <span className="text-slate-500">Duration</span>

                <span className="font-semibold text-slate-900">
                  {destination.duration}
                </span>
              </div>

              {/* CTA */}

              <button
                type="button"
                className="
                  mt-6
                  w-full
                  rounded-xl
                  bg-sky-600
                  px-6
                  py-3.5
                  font-semibold
                  text-white

                  transition
                  duration-300

                  hover:bg-sky-700
                  hover:shadow-lg
                "
              >
                Plan Your Trip
              </button>
            </aside>
          </div>
        </div>
      </main>
    </>
  );
}
