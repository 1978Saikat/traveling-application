import { stories } from "@/data/stories";
import StoriesHero from "@/components/travelerStories/StoriesHero";
import StoryFilter from "@/components/travelerStories/StoryFilter";
import StoriesGrid from "@/components/travelerStories/StoriesGrid";

export default function TravelerStories() {
  return (
    <>
      <StoriesHero />
      <StoryFilter />
      <StoriesGrid />
    </>
  );
}
