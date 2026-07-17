import Container from "../common/Container";
import heroImage from "@/assets/images/stories/traveler-stories-bg.png";

export default function StoriesHero() {
  return (
    <section
      className="
        relative
        h-[420px]
        bg-cover
        bg-center
      "
      style={{
        backgroundImage: `url(${heroImage})`,
      }}
    >
      <div className="absolute inset-0 bg-black/55" />

      <Container>
        <div className="relative z-10 flex h-[420px] flex-col items-center justify-center text-center">
          <h1 className="text-5xl font-bold text-white">Traveler Stories</h1>

          <p className="mt-6 max-w-3xl text-lg text-white/90">
            Discover authentic experiences shared by travelers from around the
            world. Explore destinations through real stories, memorable moments,
            and breathtaking journeys.
          </p>
        </div>
      </Container>
    </section>
  );
}
