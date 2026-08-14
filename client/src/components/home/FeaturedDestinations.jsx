import { Link } from "react-router-dom";
import { FaMapMarkerAlt, FaStar } from "react-icons/fa";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import DestinationCard from "./DestinationCard";
import { destinations } from "@/data/destinations";

export default function FeaturedDestinations() {
  return (
    <section className="bg-white py-15">
      <Container>
        <SectionHeading
          badge="Popular Places"
          title="Featured Destinations"
          description="Discover hand-picked destinations loved by thousands of travelers around the world."
        />

        <div
          className="
            grid
            gap-8
            sm:grid-cols-2
            xl:grid-cols-4
          "
        >
          {destinations.map((destination) => (
            <DestinationCard key={destination.id} destination={destination} />
          ))}
        </div>

        <div className="mt-16 text-center hidden">
          <Link
            to="/search"
            className="
              rounded-xl
              bg-sky-600
              px-8
              py-4
              font-semibold
              text-white
              transition
              hover:bg-sky-700
            "
          >
            Explore All Destinations
          </Link>
        </div>
      </Container>
    </section>
  );
}
