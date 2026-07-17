import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

import Container from "../common/Container";
import TestimonialCard from "../testimonials/TestimonialCard";
import { testimonials } from "@/data/testimonials";
import { Link } from "react-router-dom";

import testimonialsBg from "@/assets/images/testimonials/testimonials-bg.png";

import { FaArrowRight } from "react-icons/fa";

export default function Testimonials() {
  const [emblaRef] = useEmblaCarousel(
    {
      loop: true,
      align: "start",
    },
    [
      Autoplay({
        delay: 4000,
      }),
    ],
  );

  return (
    <section
      className="
        relative
        overflow-hidden
        bg-cover
        bg-center
        bg-no-repeat
        py-24
      "
      style={{
        backgroundImage: `url(${testimonialsBg})`,
      }}
    >
      <div className="absolute inset-0 bg-slate-900/65" />

      <Container>
        <div className="relative z-10">
          <div className="mb-14 text-center">
            <h2 className="text-4xl font-bold text-white">
              What Our Travelers Say
            </h2>

            <p className="mt-4 text-lg text-white/80">
              Thousands of happy travelers trust us every year.
            </p>
          </div>

          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex py-4">
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="
                    min-w-0
                    flex-[0_0_100%]
                    px-4
                    md:flex-[0_0_50%]
                    lg:flex-[0_0_33.333%]
                  "
                >
                  <TestimonialCard testimonial={testimonial} />
                </div>
              ))}
            </div>
          </div>
          <div className="mt-12 flex justify-center">
            <Link
              to="/traveler-stories"
              className="
              rounded-full
              bg-white
              px-8
              py-3
              font-semibold
              text-slate-900
              transition
              hover:bg-sky-700
              hover:text-white
            "
            >
              View All Traveler Stories →
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
