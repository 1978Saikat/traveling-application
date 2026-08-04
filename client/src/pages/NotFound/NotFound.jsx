import SEO from "@/components/seo/SEO";
import StructuredData from "@/components/seo/StructuredData";

export default function NotFound() {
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
    </>
  );
}
