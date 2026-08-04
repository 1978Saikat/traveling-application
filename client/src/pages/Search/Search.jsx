import SEO from "@/components/seo/SEO";
import StructuredData from "@/components/seo/StructuredData";

import { useState } from "react";

import Container from "@/components/common/Container";

import SearchHeader from "@/components/searchResults/SearchHeader";
import FilterSidebar from "@/components/searchResults/FilterSidebar";
import FilterButton from "@/components/searchResults/FilterButton";
import FilterDrawer from "@/components/searchResults/FilterDrawer";
import SortDrawer from "@/components/searchResults/SortDrawer";
import SortDropdown from "@/components/searchResults/SortDropdown";
import HotelGrid from "@/components/searchResults/HotelGrid";
import Pagination from "@/components/searchResults/Pagination";

export default function Search() {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isSortOpen, setIsSortOpen] = useState(false);

  // Filter Drawer
  const openFilters = () => {
    setIsFilterOpen(true);
  };

  const closeFilters = () => {
    setIsFilterOpen(false);
  };

  // Sort Drawer
  const openSort = () => {
    setIsSortOpen(true);
  };

  const closeSort = () => {
    setIsSortOpen(false);
  };

  return (
    <main className="bg-slate-50 py-8 lg:py-10">
      <Container>
        <SEO
          title="Home"
          description="Discover hotels, homestays, cab services and food packages across India with TravelMate."
          keywords={[
            "TravelMate",
            "Hotels",
            "Homestays",
            "Travel Booking",
            "Cab Services",
            "Food Packages",
            "India Tourism",
          ]}
          canonical="/"
        />
        {/* Search Summary */}
        <SearchHeader />

        {/* Mobile & Tablet Toolbar */}
        <FilterButton onFilterClick={openFilters} onSortClick={openSort} />

        {/* Mobile Filter Drawer */}
        <FilterDrawer isOpen={isFilterOpen} onClose={closeFilters} />

        {/* Mobile Sort Drawer */}
        <SortDrawer isOpen={isSortOpen} onClose={closeSort} />

        {/* Main Layout */}
        <section
          className="
            grid
            gap-8

            lg:grid-cols-[320px_1fr]
          "
        >
          {/* Desktop Filter Sidebar */}
          <aside className="hidden lg:block">
            <FilterSidebar />
          </aside>

          {/* Right Content */}
          <section className="min-w-0">
            {/* Desktop Sort */}
            <div className="hidden lg:block">
              <SortDropdown />
            </div>

            {/* Hotels */}
            <HotelGrid />

            {/* Pagination */}
            <Pagination />
          </section>
        </section>
      </Container>
    </main>
  );
}
