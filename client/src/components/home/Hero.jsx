import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Container from "../common/Container";
import SearchBar from "../search/SearchBar";
import MobileSearchBar from "../search/MobileSearchBar";
import SearchFilterModal from "../search/SearchFilterModal";

import heroImage from "@/assets/images/about/aboutHero.mp4";

const initialSearch = {
  destination: "",
  checkIn: "",
  checkOut: "",
  adults: 2,
  children: 0,
  rooms: 1,
  service: "all",
};

export default function Hero() {
  const navigate = useNavigate();

  const [showFilters, setShowFilters] = useState(false);
  const [searchValues, setSearchValues] = useState(initialSearch);
  const [error, setError] = useState("");

  const handleChange = (updatedValues) => {
    setSearchValues(updatedValues);
    setError("");
  };

  const handleSearch = () => {
    if (!searchValues.destination.trim()) {
      setError("Please enter your destination.");
      return;
    }

    if (
      searchValues.checkIn &&
      searchValues.checkOut &&
      searchValues.checkOut <= searchValues.checkIn
    ) {
      setError("Check-out must be after check-in.");
      return;
    }

    if (searchValues.adults < 1 || searchValues.rooms < 1) {
      setError("Please select at least one adult and one room.");
      return;
    }

    const params = new URLSearchParams();

    Object.entries(searchValues).forEach(([key, value]) => {
      params.set(key, String(value));
    });

    navigate(`/search?${params.toString()}`);
  };

  return (
    <>
      <section className="relative overflow-hidden bg-cover bg-center">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        >
          <source src={heroImage} type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-black/45" />

        <Container>
          <div className="relative z-10 flex min-h-[560px] flex-col justify-center py-20 sm:min-h-[600px] md:min-h-[650px] xl:min-h-[700px]">
            <h1 className="max-w-6xl text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              Find Your Dream Stay Anywhere
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-7 text-white/90 sm:text-lg lg:text-xl">
              Hotels, Homestays, Food Packages and Cab Services in one booking.
            </p>

            <div className="mt-10">
              <div className="hidden xl:block">
                <SearchBar
                  values={searchValues}
                  onChange={handleChange}
                  onSubmit={handleSearch}
                />
              </div>

              <div className="block xl:hidden">
                <MobileSearchBar
                  values={searchValues}
                  onSearchClick={() => setShowFilters(true)}
                  onFilterClick={() => setShowFilters(true)}
                />
              </div>

              {error && (
                <p className="mt-3 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-red-600">
                  {error}
                </p>
              )}
            </div>
          </div>
        </Container>
      </section>

      <SearchFilterModal
        isOpen={showFilters}
        onClose={() => setShowFilters(false)}
        values={searchValues}
        onChange={handleChange}
        onSubmit={handleSearch}
      />
    </>
  );
}
