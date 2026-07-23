import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import FeatureCard from "./FeatureCard";
import { features } from "@/data/features";

export default function WhyChooseUs() {
  return (
    <section className="bg-slate-50 py-15">
      <Container>
        <SectionHeading
          badge="Why Us"
          title="Why Choose Us"
          description="Everything you need for a comfortable, safe and memorable travel experience."
        />

        <div
          className="
            grid
            gap-8
            sm:grid-cols-3
            lg:grid-cols-3
            xl:grid-cols-5
          "
        >
          {features.map((feature) => (
            <FeatureCard key={feature.id} feature={feature} />
          ))}
        </div>
      </Container>
    </section>
  );
}
