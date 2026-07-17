import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";

export default function TestimonialCard({ testimonial }) {
  return (
    <div
      className="
        group
        flex
        h-full
        flex-col
        rounded-3xl
        bg-white
        p-8
        shadow-lg
        transition-all
        duration-300
        hover:-translate-y-2
        hover:shadow-xl
      "
    >
      <div className="flex items-center gap-4">
        <img
          src={testimonial.image}
          alt={testimonial.name}
          className="h-16 w-16 rounded-full object-cover"
        />

        <div>
          <h3 className="text-2xl font-semibold text-slate-900">
            {testimonial.name}
          </h3>

          <p className="text-gray-500">{testimonial.location}</p>
        </div>
      </div>

      <div className="mt-6 flex gap-1 text-yellow-400">
        {[1, 2, 3, 4, 5].map((star) => {
          if (testimonial.rating >= star) {
            return <FaStar key={star} />;
          }

          if (testimonial.rating >= star - 0.5) {
            return <FaStarHalfAlt key={star} />;
          }

          return <FaRegStar key={star} />;
        })}
      </div>

      <div className="mt-5 flex-1">
        <p
          className="
            text-gray-600
            leading-7
            transition-all
            duration-500

            line-clamp-4

            lg:group-hover:line-clamp-none

            md:line-clamp-none
            "
        >
          {testimonial.review}
        </p>
      </div>
    </div>
  );
}
