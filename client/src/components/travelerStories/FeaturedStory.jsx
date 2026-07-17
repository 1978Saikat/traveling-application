import { Link } from "react-router-dom";

export default function FeaturedStory({ story }) {
  return (
    <section className="mb-20">
      <div
        className="
        overflow-hidden
        rounded-3xl
        bg-white
        shadow-xl
        lg:grid
        lg:grid-cols-2
      "
      >
        <img
          src={story.image}
          alt={story.title}
          className="h-full w-full object-cover"
        />

        <div className="flex flex-col justify-center p-10">
          <span className="mb-3 text-sm font-semibold uppercase tracking-widest text-sky-600">
            Featured Story
          </span>

          <h2 className="text-4xl font-bold">{story.title}</h2>

          <p className="mt-5 text-gray-600 leading-8">{story.description}</p>

          <div className="mt-8 flex items-center gap-4">
            <img
              src={story.avatar}
              alt={story.author}
              className="h-14 w-14 rounded-full object-cover"
            />

            <div>
              <h4 className="font-semibold">{story.author}</h4>

              <p className="text-sm text-gray-500">{story.location}</p>
            </div>
          </div>

          <Link
            to={`/traveler-stories/${story.id}`}
            className="
              mt-8
              inline-flex
              w-fit
              rounded-full
              bg-sky-600
              px-6
              py-3
              text-white
              transition
              hover:bg-sky-700
            "
          >
            Read Full Story →
          </Link>
        </div>
      </div>
    </section>
  );
}
