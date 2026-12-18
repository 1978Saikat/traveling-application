import SEO from "@/components/seo/SEO";
import Container from "@/components/common/Container";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

import hotels from "@/data/hotels";
import homestays from "@/data/homestays";

import SearchHeader from "@/components/searchResults/SearchHeader";
import FilterSidebar from "@/components/searchResults/FilterSidebar";
import FilterButton from "@/components/searchResults/FilterButton";
import FilterDrawer from "@/components/searchResults/FilterDrawer";
import SortDrawer from "@/components/searchResults/SortDrawer";
import SortDropdown from "@/components/searchResults/SortDropdown";
import HotelGrid from "@/components/searchResults/HotelGrid";
import Pagination from "@/components/searchResults/Pagination";

// Default search values
const defaultSearch = {
  destination: "",
  checkIn: "",
  checkOut: "",
  adults: 2,
  children: 0,
  rooms: 1,
  service: "all",
};

// Default filter values
const defaultFilters = {
  propertyTypes: [],
  maxPrice: 20000,
  starRatings: [],
  guestRatings: [],
  facilities: [],
  mealPlans: [],
  cancellationPolicies: [],
};

const PAGE_SIZE = 4;

// Normalize hotel and homestay data
const normalizeProperty = (property, collection) => {
  const propertyType = property.type?.toLowerCase() || "";

  const propertyCollection =
    collection === "hotel" && propertyType.includes("homestay")
      ? "homestay"
      : collection;

  return {
    ...property,

    propertyCollection,

    price: Number(property.pricing?.current) || 0,

    starRating: Number(property.rating?.stars) || 0,

    guestRating: Number(property.rating?.score) || 0,

    reviewCount: Number(property.rating?.reviews) || 0,

    guestCapacity:
      Number(property.property?.guests ?? property.capacity?.guests) || 0,

    amenities: Array.isArray(property.amenities) ? property.amenities : [],

    policies: property.policies || {},

    roomsLeft: property.availability?.roomsLeft ?? null,
  };
};

// Property type matching
const matchesPropertyType = (property, selectedTypes) => {
  if (!selectedTypes.length) return true;

  const type = property.type?.toLowerCase() || "";
  const category = property.category?.toLowerCase() || "";
  const collection = property.propertyCollection;

  return selectedTypes.some((selectedType) => {
    switch (selectedType.toLowerCase()) {
      case "hotels":
        return (
          collection === "hotel" &&
          !type.includes("resort") &&
          !category.includes("resort")
        );

      case "resorts":
        return type.includes("resort") || category.includes("resort");

      case "homestays":
        return collection === "homestay" || type.includes("homestay");

      case "apartments":
        return type.includes("apartment") || category.includes("apartment");

      case "villas":
        return type.includes("villa") || category.includes("villa");

      default:
        return false;
    }
  });
};

// Facility matching
const matchesFacility = (property, facility) => {
  const amenities = property.amenities.map((item) =>
    String(item).toLowerCase(),
  );

  const policies = property.policies;

  switch (facility.toLowerCase()) {
    case "free wifi":
      return amenities.some((item) =>
        ["free wifi", "wifi", "wi-fi"].includes(item),
      );

    case "free parking":
      return amenities.some((item) =>
        ["free parking", "parking"].includes(item),
      );

    case "pet friendly":
      return (
        policies.petsAllowed === true || amenities.includes("pet friendly")
      );

    default:
      return amenities.includes(facility.toLowerCase());
  }
};

// Meal plan matching
const matchesMealPlan = (property, mealPlan) => {
  const selected = mealPlan.toLowerCase();
  const policies = property.policies;

  if (
    selected === "breakfast included" &&
    policies.breakfastIncluded === true
  ) {
    return true;
  }

  const propertyMealPlans = [
    property.mealPlan,
    ...(Array.isArray(property.mealPlans) ? property.mealPlans : []),
  ]
    .filter(Boolean)
    .map((item) => String(item).toLowerCase());

  return propertyMealPlans.includes(selected);
};

// Cancellation policy matching
const matchesCancellationPolicy = (property, selectedPolicy) => {
  const policies = property.policies;

  const cancellationType = policies.cancellationType?.toLowerCase() || "";

  switch (selectedPolicy.toLowerCase()) {
    case "free cancellation":
      return policies.freeCancellation === true;

    case "partially refundable":
      return cancellationType === "partially-refundable";

    case "non-refundable":
      return (
        cancellationType === "non-refundable" ||
        policies.freeCancellation === false
      );

    default:
      return false;
  }
};

// Sorting helpers
const getPropertyPrice = (property) => {
  return Number(property.price ?? property.pricing?.current ?? 0);
};

const getPropertyRating = (property) => {
  return Number(property.guestRating ?? property.rating?.score ?? 0);
};

const getReviewCount = (property) => {
  return Number(property.reviewCount ?? property.rating?.reviews ?? 0);
};

const getPropertyDiscount = (property) => {
  const currentPrice = getPropertyPrice(property);
  const originalPrice = Number(property.pricing?.original) || 0;

  if (originalPrice <= 0 || currentPrice >= originalPrice) {
    return 0;
  }

  return ((originalPrice - currentPrice) / originalPrice) * 100;
};

// Main Search component
export default function Search() {
  const [searchParams, setSearchParams] = useSearchParams();

  // Mobile drawers
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isSortOpen, setIsSortOpen] = useState(false);

  // Filter states
  const [draftFilters, setDraftFilters] = useState(defaultFilters);
  const [appliedFilters, setAppliedFilters] = useState(defaultFilters);

  // Sorting and pagination
  const [sortBy, setSortBy] = useState("recommended");
  const [currentPage, setCurrentPage] = useState(1);

  // Read search criteria from URL
  const searchCriteria = {
    destination: searchParams.get("destination") || defaultSearch.destination,

    checkIn: searchParams.get("checkIn") || defaultSearch.checkIn,

    checkOut: searchParams.get("checkOut") || defaultSearch.checkOut,

    adults: Math.max(1, Number(searchParams.get("adults")) || 2),

    children: Math.max(0, Number(searchParams.get("children")) || 0),

    rooms: Math.max(1, Number(searchParams.get("rooms")) || 1),

    service: searchParams.get("service") || defaultSearch.service,
  };

  // Combine and normalize hotel and homestay data
  const allProperties = useMemo(() => {
    const hotelProperties = hotels.map((hotel) =>
      normalizeProperty(hotel, "hotel"),
    );

    const homestayProperties = homestays.map((homestay) =>
      normalizeProperty(homestay, "homestay"),
    );

    return [...hotelProperties, ...homestayProperties];
  }, []);

  // Filter properties using search criteria
  const searchedProperties = useMemo(() => {
    const destination = searchCriteria.destination.trim().toLowerCase();

    const totalGuests = searchCriteria.adults + searchCriteria.children;

    return allProperties.filter((property) => {
      const city = property.location?.city?.toLowerCase() || "";
      const state = property.location?.state?.toLowerCase() || "";
      const country = property.location?.country?.toLowerCase() || "";
      const propertyName = property.name?.toLowerCase() || "";
      const propertyType = property.type?.toLowerCase() || "";

      const matchesDestination =
        !destination ||
        city.includes(destination) ||
        state.includes(destination) ||
        country.includes(destination) ||
        propertyName.includes(destination);

      const matchesService =
        searchCriteria.service === "all" ||
        (searchCriteria.service === "hotel" &&
          property.propertyCollection === "hotel" &&
          !propertyType.includes("homestay")) ||
        (searchCriteria.service === "homestay" &&
          property.propertyCollection === "homestay");

      const matchesGuests = property.guestCapacity >= totalGuests;

      return matchesDestination && matchesService && matchesGuests;
    });
  }, [
    allProperties,
    searchCriteria.destination,
    searchCriteria.adults,
    searchCriteria.children,
    searchCriteria.service,
  ]);

  // Apply all seven filters
  const filteredProperties = useMemo(() => {
    return searchedProperties.filter((property) => {
      const matchesType = matchesPropertyType(
        property,
        appliedFilters.propertyTypes,
      );

      const matchesPrice = property.price <= appliedFilters.maxPrice;

      const matchesStars =
        !appliedFilters.starRatings.length ||
        appliedFilters.starRatings.includes(property.starRating);

      const matchesGuestRating =
        !appliedFilters.guestRatings.length ||
        appliedFilters.guestRatings.some(
          (rating) => property.guestRating >= rating,
        );

      const matchesFacilities =
        !appliedFilters.facilities.length ||
        appliedFilters.facilities.every((facility) =>
          matchesFacility(property, facility),
        );

      const matchesMealPlans =
        !appliedFilters.mealPlans.length ||
        appliedFilters.mealPlans.some((mealPlan) =>
          matchesMealPlan(property, mealPlan),
        );

      const matchesCancellation =
        !appliedFilters.cancellationPolicies.length ||
        appliedFilters.cancellationPolicies.some((policy) =>
          matchesCancellationPolicy(property, policy),
        );

      return (
        matchesType &&
        matchesPrice &&
        matchesStars &&
        matchesGuestRating &&
        matchesFacilities &&
        matchesMealPlans &&
        matchesCancellation
      );
    });
  }, [searchedProperties, appliedFilters]);

  // Sort properties
  const sortedProperties = useMemo(() => {
    const properties = [...filteredProperties];

    // Preserve original order when values are equal
    const indexedProperties = properties.map((property, index) => ({
      property,
      index,
    }));

    const sortValue = (property) => {
      switch (sortBy) {
        case "price-low":
          return getPropertyPrice(property);

        case "price-high":
          return getPropertyPrice(property);

        case "rating":
          return getPropertyRating(property);

        case "reviews":
          return getReviewCount(property);

        case "discount":
          return getPropertyDiscount(property);

        case "newest":
          return new Date(
            property.createdAt ||
              property.dateAdded ||
              property.created_at ||
              0,
          ).getTime();

        default:
          return 0;
      }
    };

    if (sortBy === "recommended" || !sortBy) {
      return properties;
    }

    const descendingSort = [
      "price-high",
      "rating",
      "reviews",
      "discount",
      "newest",
    ].includes(sortBy);

    indexedProperties.sort((a, b) => {
      const valueA = sortValue(a.property);
      const valueB = sortValue(b.property);

      const difference = descendingSort ? valueB - valueA : valueA - valueB;

      return difference || a.index - b.index;
    });

    return indexedProperties.map((item) => item.property);
  }, [filteredProperties, sortBy]);

  // Pagination
  const totalPages = Math.ceil(sortedProperties.length / PAGE_SIZE);

  const paginatedProperties = useMemo(() => {
    const startIndex = (currentPage - 1) * PAGE_SIZE;

    return sortedProperties.slice(startIndex, startIndex + PAGE_SIZE);
  }, [sortedProperties, currentPage]);

  const showingFrom =
    sortedProperties.length === 0 ? 0 : (currentPage - 1) * PAGE_SIZE + 1;

  const showingTo = Math.min(currentPage * PAGE_SIZE, sortedProperties.length);

  // Reset pagination when URL search criteria change
  const searchQuery = searchParams.toString();

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);

  // Reset pagination when filters or sorting change
  useEffect(() => {
    setCurrentPage(1);
  }, [appliedFilters, sortBy]);

  // Update search criteria and URL
  const handleSearch = (updatedCriteria) => {
    const params = new URLSearchParams();

    Object.entries(updatedCriteria).forEach(([key, value]) => {
      if (value !== "" && value !== null && value !== undefined) {
        params.set(key, String(value));
      }
    });

    setSearchParams(params);
  };

  // Update draft filter values
  const handleFilterChange = (filterName, value) => {
    setDraftFilters((previous) => ({
      ...previous,
      [filterName]: value,
    }));
  };

  // Apply filters
  const handleApplyFilters = () => {
    setAppliedFilters({ ...draftFilters });
    setCurrentPage(1);
    setIsFilterOpen(false);
  };

  // Clear filters
  const handleClearFilters = () => {
    setDraftFilters(defaultFilters);
    setAppliedFilters(defaultFilters);
    setCurrentPage(1);
  };

  // Sorting
  const handleSortChange = (value) => {
    setSortBy(value);
    setCurrentPage(1);
    setIsSortOpen(false);
  };

  // Open mobile filters with currently applied values
  const handleOpenFilters = () => {
    setDraftFilters({ ...appliedFilters });
    setIsFilterOpen(true);
  };

  return (
    <main className="bg-slate-50 py-8 lg:py-10">
      <Container>
        <SEO
          title="Available Properties | TravelMate"
          description="Find hotels and homestays matching your travel requirements with TravelMate."
          keywords={[
            "TravelMate",
            "Hotels",
            "Homestays",
            "Travel Booking",
            "India Tourism",
          ]}
          canonical="/search"
        />

        {/* Search Header */}
        <SearchHeader
          searchCriteria={searchCriteria}
          totalProperties={searchedProperties.length}
          onSearch={handleSearch}
        />

        {/* Mobile Filter and Sort Buttons */}
        <FilterButton
          onFilterClick={handleOpenFilters}
          onSortClick={() => setIsSortOpen(true)}
        />

        {/* Mobile Filter Drawer */}
        <FilterDrawer
          isOpen={isFilterOpen}
          onClose={() => setIsFilterOpen(false)}
          filters={draftFilters}
          onFilterChange={handleFilterChange}
          onApply={handleApplyFilters}
          onClear={handleClearFilters}
        />

        {/* Mobile Sort Drawer */}
        <SortDrawer
          isOpen={isSortOpen}
          onClose={() => setIsSortOpen(false)}
          sortBy={sortBy}
          onSortChange={handleSortChange}
        />

        {/* Search Results Layout */}
        <section className="grid gap-8 lg:grid-cols-[320px_1fr]">
          {/* Desktop Filter Sidebar */}
          <aside className="hidden lg:block">
            <FilterSidebar
              filters={draftFilters}
              onFilterChange={handleFilterChange}
              onApply={handleApplyFilters}
              onClear={handleClearFilters}
            />
          </aside>

          {/* Results Section */}
          <section className="min-w-0">
            {/* Desktop Sorting */}
            <div className="hidden lg:block">
              <SortDropdown
                sortBy={sortBy}
                onSortChange={handleSortChange}
                totalProperties={sortedProperties.length}
                showingFrom={showingFrom}
                showingTo={showingTo}
              />
            </div>

            {/* Property Cards */}
            <HotelGrid hotels={paginatedProperties} />

            {/* Pagination */}
            {totalPages > 1 && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            )}
          </section>
        </section>
      </Container>
    </main>
  );
}
