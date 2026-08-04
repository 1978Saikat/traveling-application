/* ==========================================================
   hotels.js

   Purpose:
   --------
   Stores hotel information used throughout the application.

   Used By:
   --------
   • Hotels Page
   • Hotel Details Page
   • Featured Hotels
   • Search
   • Filters
   • SEO
   • Structured Data

   Future Backend:
   ---------------
   This file will later be replaced by MongoDB API data
   without changing the frontend components.

========================================================== */

const hotels = [
    {
        /* ======================================
           Basic Information
        ======================================= */

        id: 1,

        slug: "the-himalayan-retreat",

        name: "The Himalayan Retreat",

        category: "Luxury Hotel",

        type: "Hotel",

        featured: true,

        /* ======================================
           SEO
        ======================================= */

        metaTitle:
            "The Himalayan Retreat | Luxury Hotel in Darjeeling | TravelMate",

        metaDescription:
            "Book The Himalayan Retreat in Darjeeling with mountain views, breakfast included, and flexible cancellation.",

        canonical: "/hotels/the-himalayan-retreat",

        /* ======================================
           Description
        ======================================= */

        shortDescription:
            "A premium mountain-view hotel offering luxury rooms and modern amenities.",

        description:
            "The Himalayan Retreat is a luxury hotel located in Darjeeling offering breathtaking Himalayan views, premium accommodation, local cuisine, and personalized hospitality.",

        /* ======================================
           Location
        ======================================= */

        location: {
            city: "Darjeeling",

            state: "West Bengal",

            country: "India",

            address:
                "Mall Road, Darjeeling, West Bengal",

            coordinates: {
                latitude: 27.041,

                longitude: 88.266,
            },
        },

        /* ======================================
           Images
        ======================================= */

        thumbnail:
            "/images/hotels/the-himalayan-retreat/thumb.jpg",

        images: [
            "/images/hotels/the-himalayan-retreat/hero.jpg",

            "/images/hotels/the-himalayan-retreat/room-1.jpg",

            "/images/hotels/the-himalayan-retreat/room-2.jpg",

            "/images/hotels/the-himalayan-retreat/restaurant.jpg",

            "/images/hotels/the-himalayan-retreat/view.jpg",
        ],

        /* ======================================
           Pricing
        ======================================= */

        pricing: {
            current: 4999,

            original: 6499,

            currency: "INR",
        },

        /* ======================================
           Ratings
        ======================================= */

        rating: {
            score: 9.1,

            reviews: 245,

            stars: 4,
        },

        /* ======================================
           Availability
        ======================================= */

        availability: {
            roomsLeft: 2,

            status: "Limited Availability",
        },

        /* ======================================
           Amenities
        ======================================= */

        amenities: [
            "Free WiFi",
            "Breakfast Included",
            "Restaurant",
            "Parking",
            "Mountain View",
            "Room Service",
            "Family Rooms",
            "24 Hour Front Desk",
        ],

        /* ======================================
           Policies
        ======================================= */

        policies: {
            checkIn: "2:00 PM",

            checkOut: "11:00 AM",

            freeCancellation: true,

            breakfastIncluded: true,

            payAtProperty: true,
        },

        /* ======================================
           Room Types
        ======================================= */

        roomTypes: [
            {
                id: 1,

                name: "Deluxe Room",

                guests: 2,

                beds: "1 King Bed",

                price: 4999,
            },

            {
                id: 2,

                name: "Family Suite",

                guests: 4,

                beds: "2 Queen Beds",

                price: 6999,
            },
        ],

        /* ======================================
           Nearby Places
        ======================================= */

        nearbyPlaces: [
            {
                name: "Mall Road",

                distance: "500 m",
            },

            {
                name: "Tiger Hill",

                distance: "9 km",
            },

            {
                name: "Darjeeling Railway Station",

                distance: "1.2 km",
            },
        ],
    },

    /* ===================================
    Hotel 2
    ====================================== */

    {
        id: 2,

        slug: "blue-ocean-resort",

        name: "Blue Ocean Resort",

        category: "Luxury Beach Resort",

        type: "Resort",

        featured: true,

        metaTitle:
            "Blue Ocean Resort | Beach Resort in Puri | TravelMate",

        metaDescription:
            "Luxury beach resort in Puri with sea view rooms, swimming pool, breakfast and private beach access.",

        canonical: "/hotels/blue-ocean-resort",

        shortDescription:
            "Premium beachside resort overlooking the Bay of Bengal.",

        description:
            "Blue Ocean Resort offers luxurious accommodation with panoramic sea views, premium dining and family-friendly facilities.",

        location: {
            city: "Puri",

            state: "Odisha",

            country: "India",

            address: "Marine Drive Road, Puri",

            coordinates: {
                latitude: 19.8135,

                longitude: 85.8312,
            },
        },

        thumbnail:
            "/images/hotels/blue-ocean-resort/thumb.jpg",

        images: [
            "/images/hotels/blue-ocean-resort/hero.jpg",
            "/images/hotels/blue-ocean-resort/room-1.jpg",
            "/images/hotels/blue-ocean-resort/pool.jpg",
            "/images/hotels/blue-ocean-resort/restaurant.jpg",
            "/images/hotels/blue-ocean-resort/beach.jpg",
        ],

        pricing: {
            current: 6999,
            original: 8499,
            currency: "INR",
        },

        rating: {
            score: 9.4,
            reviews: 381,
            stars: 5,
        },

        availability: {
            roomsLeft: 5,
            status: "Available",
        },

        amenities: [
            "Swimming Pool",
            "Free WiFi",
            "Restaurant",
            "Breakfast Included",
            "Beach Access",
            "Spa",
            "Parking",
            "Room Service",
        ],

        policies: {
            checkIn: "2:00 PM",
            checkOut: "11:00 AM",
            freeCancellation: true,
            breakfastIncluded: true,
            payAtProperty: false,
        },

        roomTypes: [
            {
                id: 1,
                name: "Ocean View Room",
                guests: 2,
                beds: "King Bed",
                price: 6999,
            },
            {
                id: 2,
                name: "Luxury Suite",
                guests: 4,
                beds: "King Bed + Sofa Bed",
                price: 9999,
            },
        ],

        nearbyPlaces: [
            {
                name: "Puri Beach",
                distance: "100 m",
            },
            {
                name: "Jagannath Temple",
                distance: "2 km",
            },
            {
                name: "Puri Railway Station",
                distance: "3 km",
            },
        ],
    },

    /* ===================================
    Hotel 3
    ====================================== */

    {
        id: 3,

        slug: "green-valley-homestay",

        name: "Green Valley Homestay",

        category: "Mountain Homestay",

        type: "Homestay",

        featured: false,

        metaTitle:
            "Green Valley Homestay | Homestay in Gangtok | TravelMate",

        metaDescription:
            "Comfortable mountain homestay in Gangtok with local food, free WiFi and beautiful valley views.",

        canonical: "/homestays/green-valley-homestay",

        shortDescription:
            "Cozy family-operated homestay surrounded by mountains.",

        description:
            "Experience authentic Sikkim hospitality with scenic mountain views and homemade local cuisine.",

        location: {
            city: "Gangtok",

            state: "Sikkim",

            country: "India",

            address: "MG Marg Road, Gangtok",

            coordinates: {
                latitude: 27.3389,

                longitude: 88.6065,
            },
        },

        thumbnail:
            "/images/hotels/green-valley-homestay/thumb.jpg",

        images: [
            "/images/hotels/green-valley-homestay/hero.jpg",
            "/images/hotels/green-valley-homestay/room.jpg",
            "/images/hotels/green-valley-homestay/garden.jpg",
            "/images/hotels/green-valley-homestay/dining.jpg",
        ],

        pricing: {
            current: 3299,
            original: 3999,
            currency: "INR",
        },

        rating: {
            score: 8.8,
            reviews: 172,
            stars: 3,
        },

        availability: {
            roomsLeft: 4,
            status: "Available",
        },

        amenities: [
            "Free WiFi",
            "Garden",
            "Breakfast Included",
            "Parking",
            "Mountain View",
        ],

        policies: {
            checkIn: "1:00 PM",
            checkOut: "11:00 AM",
            freeCancellation: false,
            breakfastIncluded: true,
            payAtProperty: true,
        },

        roomTypes: [
            {
                id: 1,
                name: "Standard Room",
                guests: 2,
                beds: "Queen Bed",
                price: 3299,
            },
        ],

        nearbyPlaces: [
            {
                name: "MG Marg",
                distance: "1 km",
            },
            {
                name: "Rumtek Monastery",
                distance: "22 km",
            },
        ],
    },

    /* ===================================
    Hotel 4
    ====================================== */

    {
        id: 4,

        slug: "royal-palace-hotel",

        name: "Royal Palace Hotel",

        category: "Luxury Heritage Hotel",

        type: "Luxury Hotel",

        featured: true,

        metaTitle:
            "Royal Palace Hotel | Luxury Heritage Hotel in Jaipur | TravelMate",

        metaDescription:
            "Experience royal luxury in Jaipur with palace-style rooms, spa, fine dining and heritage hospitality.",

        canonical: "/hotels/royal-palace-hotel",

        shortDescription:
            "A heritage luxury hotel inspired by Rajasthan's royal palaces.",

        description:
            "Royal Palace Hotel combines traditional Rajasthani architecture with modern luxury, offering elegant rooms, world-class dining, spa facilities and exceptional hospitality.",

        location: {
            city: "Jaipur",

            state: "Rajasthan",

            country: "India",

            address: "MI Road, Jaipur",

            coordinates: {
                latitude: 26.9124,
                longitude: 75.7873,
            },
        },

        thumbnail:
            "/images/hotels/royal-palace-hotel/thumb.jpg",

        images: [
            "/images/hotels/royal-palace-hotel/hero.jpg",
            "/images/hotels/royal-palace-hotel/lobby.jpg",
            "/images/hotels/royal-palace-hotel/room.jpg",
            "/images/hotels/royal-palace-hotel/spa.jpg",
            "/images/hotels/royal-palace-hotel/pool.jpg",
        ],

        pricing: {
            current: 8999,
            original: 10999,
            currency: "INR",
        },

        rating: {
            score: 9.5,
            reviews: 521,
            stars: 5,
        },

        availability: {
            roomsLeft: 1,
            status: "Almost Sold Out",
        },

        amenities: [
            "Spa",
            "Swimming Pool",
            "Restaurant",
            "Gym",
            "Free WiFi",
            "Airport Shuttle",
            "Room Service",
            "Parking",
        ],

        policies: {
            checkIn: "2:00 PM",
            checkOut: "12:00 PM",
            freeCancellation: true,
            breakfastIncluded: true,
            payAtProperty: false,
        },

        roomTypes: [
            {
                id: 1,
                name: "Royal Deluxe Room",
                guests: 2,
                beds: "King Bed",
                price: 8999,
            },
            {
                id: 2,
                name: "Royal Suite",
                guests: 4,
                beds: "King Bed + Living Room",
                price: 12999,
            },
        ],

        nearbyPlaces: [
            {
                name: "Hawa Mahal",
                distance: "2 km",
            },
            {
                name: "City Palace",
                distance: "3 km",
            },
            {
                name: "Jantar Mantar",
                distance: "3 km",
            },
        ],
    },

    /* ===================================
    Hotel 5
    ====================================== */

    {
        id: 5,

        slug: "forest-view-cottage",

        name: "Forest View Cottage",

        category: "Nature Cottage",

        type: "Cottage",

        featured: false,

        metaTitle:
            "Forest View Cottage | Nature Stay in Coorg | TravelMate",

        metaDescription:
            "Relax in Coorg's peaceful forests with cozy cottages, breakfast, gardens and scenic nature views.",

        canonical: "/hotels/forest-view-cottage",

        shortDescription:
            "A peaceful nature retreat surrounded by lush greenery.",

        description:
            "Forest View Cottage offers a tranquil escape with comfortable rooms, beautiful gardens and breathtaking forest landscapes in Coorg.",

        location: {
            city: "Coorg",

            state: "Karnataka",

            country: "India",

            address: "Madikeri Road, Coorg",

            coordinates: {
                latitude: 12.4244,
                longitude: 75.7382,
            },
        },

        thumbnail:
            "/images/hotels/forest-view-cottage/thumb.jpg",

        images: [
            "/images/hotels/forest-view-cottage/hero.jpg",
            "/images/hotels/forest-view-cottage/room.jpg",
            "/images/hotels/forest-view-cottage/garden.jpg",
            "/images/hotels/forest-view-cottage/view.jpg",
        ],

        pricing: {
            current: 4599,
            original: 5599,
            currency: "INR",
        },

        rating: {
            score: 8.9,
            reviews: 204,
            stars: 4,
        },

        availability: {
            roomsLeft: 3,
            status: "Available",
        },

        amenities: [
            "Free WiFi",
            "Garden",
            "Parking",
            "Breakfast",
            "Nature View",
            "Campfire",
        ],

        policies: {
            checkIn: "1:00 PM",
            checkOut: "11:00 AM",
            freeCancellation: true,
            breakfastIncluded: false,
            payAtProperty: true,
        },

        roomTypes: [
            {
                id: 1,
                name: "Garden Cottage",
                guests: 2,
                beds: "Queen Bed",
                price: 4599,
            },
        ],

        nearbyPlaces: [
            {
                name: "Abbey Falls",
                distance: "8 km",
            },
            {
                name: "Raja's Seat",
                distance: "5 km",
            },
        ],
    },

    /* ===================================
    Hotel 6
    ====================================== */

    {
        id: 6,

        slug: "lake-view-residency",

        name: "Lake View Residency",

        category: "Premium Lake View Hotel",

        type: "Hotel",

        featured: false,

        /* ======================================
           SEO
        ======================================= */

        metaTitle:
            "Lake View Residency | Lake View Hotel in Udaipur | TravelMate",

        metaDescription:
            "Stay at Lake View Residency in Udaipur with beautiful lake views, modern rooms, complimentary breakfast and flexible booking options.",

        canonical: "/hotels/lake-view-residency",

        /* ======================================
           Description
        ======================================= */

        shortDescription:
            "Elegant lakeside hotel offering peaceful stays with scenic lake views.",

        description:
            "Lake View Residency provides spacious accommodation overlooking Udaipur's beautiful lakes. Enjoy comfortable rooms, delicious dining and easy access to the city's famous attractions.",

        /* ======================================
           Location
        ======================================= */

        location: {
            city: "Udaipur",

            state: "Rajasthan",

            country: "India",

            address: "Fateh Sagar Road, Udaipur",

            coordinates: {
                latitude: 24.5854,
                longitude: 73.7125,
            },
        },

        /* ======================================
           Images
        ======================================= */

        thumbnail:
            "/images/hotels/lake-view-residency/thumb.jpg",

        images: [
            "/images/hotels/lake-view-residency/hero.jpg",
            "/images/hotels/lake-view-residency/room-1.jpg",
            "/images/hotels/lake-view-residency/room-2.jpg",
            "/images/hotels/lake-view-residency/restaurant.jpg",
            "/images/hotels/lake-view-residency/lake-view.jpg",
        ],

        /* ======================================
           Pricing
        ======================================= */

        pricing: {
            current: 5499,
            original: 6999,
            currency: "INR",
        },

        /* ======================================
           Ratings
        ======================================= */

        rating: {
            score: 9.0,
            reviews: 289,
            stars: 4,
        },

        /* ======================================
           Availability
        ======================================= */

        availability: {
            roomsLeft: 6,
            status: "Available",
        },

        /* ======================================
           Amenities
        ======================================= */

        amenities: [
            "Restaurant",
            "Free WiFi",
            "Parking",
            "Lake View",
            "Breakfast Included",
            "Room Service",
            "Airport Transfer",
            "24 Hour Front Desk",
        ],

        /* ======================================
           Policies
        ======================================= */

        policies: {
            checkIn: "2:00 PM",
            checkOut: "11:00 AM",
            freeCancellation: true,
            breakfastIncluded: true,
            payAtProperty: true,
        },

        /* ======================================
           Room Types
        ======================================= */

        roomTypes: [
            {
                id: 1,
                name: "Deluxe Lake View Room",
                guests: 2,
                beds: "King Bed",
                price: 5499,
            },
            {
                id: 2,
                name: "Executive Suite",
                guests: 4,
                beds: "King Bed + Sofa Bed",
                price: 7999,
            },
        ],

        /* ======================================
           Nearby Places
        ======================================= */

        nearbyPlaces: [
            {
                name: "Fateh Sagar Lake",
                distance: "200 m",
            },
            {
                name: "City Palace",
                distance: "4 km",
            },
            {
                name: "Lake Pichola",
                distance: "3 km",
            },
            {
                name: "Udaipur Railway Station",
                distance: "5 km",
            },
        ],
    }
];

export default hotels;