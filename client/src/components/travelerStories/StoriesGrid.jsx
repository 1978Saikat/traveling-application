import Container from "../common/Container";
import StoryCard from "./StoryCard";
import { stories } from "@/data/stories";

export default function StoriesGrid() {
  return (
    <section className="py-5">
      <Container>
        <div
          className="
            grid
            auto-rows-fr
            gap-8
            md:grid-cols-2
            lg:grid-cols-3
          "
        >
          {stories.map((story) => (
            <StoryCard key={story.id} story={story} />
          ))}
        </div>
      </Container>
    </section>
  );
}
