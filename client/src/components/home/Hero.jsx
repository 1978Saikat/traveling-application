import Container from "../common/Container";
import SearchBar from "../search/SearchBar";
import heroImage from "@/assets/images/hero/hero-1.png"

export default function Hero() {
  return (
    <section
      className="
      relative
      h-[650px]
      bg-cover
      bg-center
      "
        style={{
          backgroundImage: `url(${heroImage})`,
        }}
    >
      <div className="absolute inset-0 bg-black/45" />

      <Container>
        <div className="relative z-10 flex h-[650px] flex-col justify-center">
          <h1 className="max-w-3xl text-6xl font-bold text-white">
            Find Your Dream Stay Anywhere
          </h1>

          <p className="mt-6 max-w-xl text-xl text-white/90">
            Hotels, Homestays, Food Packages and Cab Services in one booking.
          </p>

          <div className="mt-12">
            <SearchBar />
          </div>
        </div>
      </Container>
    </section>
  );
}
