import { useState } from "react";

import Container from "../common/Container";
import SearchBar from "../search/SearchBar";
import MobileSearchBar from "../search/MobileSearchBar";
import SearchFilterModal from "../search/SearchFilterModal";

// import heroImage from "@/assets/images/hero/tea_garden_cinematic_pan.mp4";
import heroImage from "@/assets/images/about/aboutHero.mp4";

export default function Hero() {
  const [showFilters, setShowFilters] = useState(false);

  return (
    <>
      <section
        className="
          relative
          overflow-hidden
          bg-cover
          bg-center
        "
        // style={{
        //   backgroundImage: `url(${heroImage})`,
        // }}
      >
        {/* ======================================
                  Background Video
              ======================================= */}

        <video
          className="
                  absolute
                  inset-0
        
                  h-full
                  w-full
        
                  object-cover
                "
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        >
          <source src={heroImage} type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/45" />

        <Container>
          <div
            className="
              relative
              z-10
              flex
              min-h-[560px]
              flex-col
              justify-center

              py-20

              sm:min-h-[600px]

              md:min-h-[650px]

              xl:min-h-[700px]
            "
          >
            {/* Heading */}
            <h1
              className="
                max-w-4xl
                font-bold
                leading-tight
                text-white

                text-4xl

                sm:text-5xl

                lg:text-6xl
              "
            >
              Find Your Dream Stay Anywhere
            </h1>

            {/* Subtitle */}
            <p
              className="
                mt-6
                max-w-2xl

                text-base
                leading-7
                text-white/90

                sm:text-lg

                lg:text-xl
              "
            >
              Hotels, Homestays, Food Packages and Cab Services in one booking.
            </p>

            {/* Search */}
            <div className="mt-10">
              {/* Desktop Search */}
              <div className="hidden xl:block">
                <SearchBar />
              </div>

              {/* Tablet & Mobile Search */}
              <div className="block xl:hidden">
                <MobileSearchBar onFilterClick={() => setShowFilters(true)} />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Search Filter Modal */}
      <SearchFilterModal
        isOpen={showFilters}
        onClose={() => setShowFilters(false)}
      />
    </>
  );
}
