import SEO from "@/components/seo/SEO";
import StructuredData from "@/components/seo/StructuredData";

import { stories } from "@/data/stories";
import StoriesHero from "@/components/travelerStories/StoriesHero";
import StoryFilter from "@/components/travelerStories/StoryFilter";
import StoriesGrid from "@/components/travelerStories/StoriesGrid";

export default function TravelerStories() {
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
      <StoriesHero />
      <StoryFilter />
      <StoriesGrid />
    </>
  );
}
