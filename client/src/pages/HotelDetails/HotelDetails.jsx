import SEO from "@/components/seo/SEO";
import StructuredData from "@/components/seo/StructuredData";

import hotelDetails from "@/data/hotelDetails";

import Breadcrumb from "@/components/common/Breadcrumb";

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

export default function HotelDetails() {
  return (
    <main className="min-h-screen bg-slate-50">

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

      {/* Breadcrumb */}
      <section className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              {
                label: "Home",
                href: "/",
              },
              {
                label: "Search",
                href: "/search",
              },
              {
                label: hotelDetails.location,
                href: "/search",
              },
              {
                label: hotelDetails.name,
              },
            ]}
          />
        </div>
      </section>

      {/* Hotel Gallery */}

      <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <HotelGallery images={hotelDetails.gallery} />
      </section>

      {/* Main Content */}

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px]">
          {/* Left Content */}

          <div className="space-y-8">
            <HotelInfo hotel={hotelDetails} />

            <Amenities amenities={hotelDetails.amenities} />

            <AboutHotel about={hotelDetails.about} />

            <RoomList rooms={hotelDetails.rooms} />

            <ReviewSection
              hotel={hotelDetails}
              summary={hotelDetails.reviewSummary}
              reviews={hotelDetails.reviews}
            />

            <NearbyPlaces nearbyPlaces={hotelDetails.nearbyPlaces} />

            <HotelMap map={hotelDetails.map} />

            <SimilarHotels hotels={hotelDetails.similarHotels} />
          </div>

          {/* Booking Sidebar */}

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <BookingCard hotel={hotelDetails} />
          </aside>
        </div>
      </section>
    </main>
  );
}
