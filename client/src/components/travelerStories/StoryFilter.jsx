import { FaSearch, FaStar, FaCheckCircle } from "react-icons/fa";
import Container from "../common/Container";

export default function StoryFilter() {
  return (
    <section className="-mt-12 relative z-20 pb-12">
      <Container>
        <div
          className="
            rounded-3xl
            bg-white/95
            p-6
            shadow-xl
            backdrop-blur-md
          "
        >
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {/* Search */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Destination
              </label>

              <div className="relative">
                <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                <input
                  type="text"
                  placeholder="Search destination..."
                  className="
                    w-full
                    rounded-xl
                    border
                    border-gray-200
                    py-3
                    pl-11
                    pr-4
                    outline-none
                    transition
                    focus:border-blue-500
                  "
                />
              </div>
            </div>

            {/* Rating */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Minimum Rating
              </label>

              <div className="relative">
                <FaStar className="absolute left-4 top-1/2 -translate-y-1/2 text-amber-400" />

                <select
                  className="
                    w-full
                    rounded-xl
                    border
                    border-gray-200
                    py-3
                    pl-11
                    pr-4
                    outline-none
                    transition
                    focus:border-blue-500
                "
                >
                  <option value="">All Ratings</option>
                  <option value="5">5 Stars</option>
                  <option value="4.5">4.5+ Stars</option>
                  <option value="4">4+ Stars</option>
                  <option value="3.5">3.5+ Stars</option>
                  <option value="3">3+ Stars</option>
                </select>
              </div>
            </div>

            {/* Sort */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Sort By
              </label>

              <select
                className="
                  w-full
                  rounded-xl
                  border
                  border-gray-200
                  py-3
                  px-4
                  outline-none
                  transition
                  focus:border-blue-500
                "
              >
                <option>Newest</option>
                <option>Oldest</option>
                <option>Highest Rated</option>
              </select>
            </div>

            {/* Verified */}
            <div className="flex items-end">
              <label
                className="
                  flex
                  w-full
                  cursor-pointer
                  items-center
                  gap-3
                  rounded-xl
                  border
                  border-gray-200
                  p-3
                  transition
                  hover:bg-slate-50
                "
              >
                <input type="checkbox" className="h-5 w-5 accent-blue-600" />

                <FaCheckCircle className="text-green-500" />

                <span className="font-medium text-gray-700">
                  Verified Travelers
                </span>
              </label>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
