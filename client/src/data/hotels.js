/* ==========================================================
   hotels.js

   Purpose:
   --------
   Single source of truth for all hotel / homestay data.

   This file contains BOTH:

   1. Listing data
      - name
      - location
      - thumbnail
      - pricing
      - rating
      - amenities
      - availability

   2. Details-page data
      - gallery
      - description
      - rooms
      - reviews
      - nearby places
      - policies
      - house rules
      - map
      - similar hotels

   Future Backend:
   ---------------
   This structure is intentionally designed so that each
   object can later become one MongoDB hotel document.

   IMPORTANT:
   ----------
   FAQ data is NOT stored here.

   FAQ is a global TravelMate feature and should have its
   own data source, for example:

   src/data/faqs.js

========================================================== */
import himalayanRetreatThumb from "@/assets/images/hotels/the-himalayan-retreat/thumb.jpg"  
import himalayanRetreatHero from "@/assets/images/hotels/the-himalayan-retreat/hero.jpg"  
import himalayanRetreatRoom1 from "@/assets/images/hotels/the-himalayan-retreat/room-1.jpg"  
import himalayanRetreatRoom2 from "@/assets/images/hotels/the-himalayan-retreat/room-2.jpg"  
import himalayanRetreatRestaurant from "@/assets/images/hotels/the-himalayan-retreat/restaurant.jpg"  
import himalayanRetreatView from "@/assets/images/hotels/the-himalayan-retreat/view.jpg" 

import blueOceanThumb from "@/assets/images/hotels/blue-ocean-resort/thumb.jpg"
import blueOceanHero from "@/assets/images/hotels/blue-ocean-resort/hero.jpg"
import blueOceanRoom from "@/assets/images/hotels/blue-ocean-resort/room-1.jpg"
import blueOceanRestaurant from "@/assets/images/hotels/blue-ocean-resort/restaurant.jpg"
import blueOceanPool from "@/assets/images/hotels/blue-ocean-resort/pool.jpg"
import blueOceanBeach from "@/assets/images/hotels/blue-ocean-resort/beach.jpg"

import greenValleyThumb from "@/assets/images/hotels/green-valley-homestay/thumb.jpg"
import greenValleyHero from "@/assets/images/hotels/green-valley-homestay/hero.jpg"
import greenValleyRoom from "@/assets/images/hotels/green-valley-homestay/room.jpg"
import greenValleyDining from "@/assets/images/hotels/green-valley-homestay/dining.jpg"
import greenValleyGarden from "@/assets/images/hotels/green-valley-homestay/garden.jpg"

import royalPalaceThumb from "@/assets/images/hotels/royal-palace-hotel/thumb.jpg"
import royalPalaceHero from "@/assets/images/hotels/royal-palace-hotel/hero.jpg"
import royalPalaceRoom from "@/assets/images/hotels/royal-palace-hotel/room.jpg"
import royalPalaceLobby from "@/assets/images/hotels/royal-palace-hotel/lobby.jpg"
import royalPalacePool from "@/assets/images/hotels/royal-palace-hotel/pool.jpg"
import royalPalaceSPA from "@/assets/images/hotels/royal-palace-hotel/spa.jpg"

import forestViewThumb from "@/assets/images/hotels/forest-view-cottage/thumb.jpg"
import forestViewHero from "@/assets/images/hotels/forest-view-cottage/hero.jpg"
import forestViewRoom from "@/assets/images/hotels/forest-view-cottage/room.jpg"
import forestViewGarden from "@/assets/images/hotels/forest-view-cottage/garden.jpg"
import forestViewView from "@/assets/images/hotels/forest-view-cottage/view.jpg"

import lakeViewThumb from "@/assets/images/hotels/lake-view-residency/thumb.jpg"
import lakeViewHero from "@/assets/images/hotels/lake-view-residency/hero.jpg"
import lakeViewRoom1 from "@/assets/images/hotels/lake-view-residency/room-1.jpg"
import lakeViewRoom2 from "@/assets/images/hotels/lake-view-residency/room-2.jpg"
import lakeViewRestaurant from "@/assets/images/hotels/lake-view-residency/restaurant.jpg"
import lakeViewLakeView from "@/assets/images/hotels/lake-view-residency/lake-view.jpg"

const hotels = [
    /* ========================================================
       HOTEL 1
    ======================================================== */

    {
        /* ------------------------------------------------------
           Basic Information
        ------------------------------------------------------ */

        id: 1,

        slug: "the-himalayan-retreat",

        name: "The Himalayan Retreat",

        category: "Luxury Hotel",

        type: "Hotel",

        featured: true,

        /* ------------------------------------------------------
           SEO
        ------------------------------------------------------ */

        metaTitle:
            "The Himalayan Retreat | Luxury Hotel in Darjeeling | TravelMate",

        metaDescription:
            "Book The Himalayan Retreat in Darjeeling with mountain views, breakfast included, and flexible cancellation.",

        canonical: "/hotels/the-himalayan-retreat",

        /* ------------------------------------------------------
           Description
        ------------------------------------------------------ */

        shortDescription:
            "A premium mountain-view hotel offering luxury rooms and modern amenities.",

        description:
            "The Himalayan Retreat is a luxury hotel located in Darjeeling offering breathtaking Himalayan views, premium accommodation, local cuisine, and personalized hospitality.",

        /* ------------------------------------------------------
           Location
        ------------------------------------------------------ */

        location: {
            city: "Darjeeling",

            state: "West Bengal",

            country: "India",

            address: "Mall Road, Darjeeling, West Bengal",

            postalCode: "734101",

            coordinates: {
                latitude: 27.041,

                longitude: 88.266,
            },
        },

        /* ------------------------------------------------------
           Images
        ------------------------------------------------------ */

        thumbnail:
            himalayanRetreatThumb,

        images: [
            himalayanRetreatHero,

            himalayanRetreatRoom1,

            himalayanRetreatRoom2,

            himalayanRetreatRestaurant,

            himalayanRetreatView,
        ],

        /* ------------------------------------------------------
           Gallery
           Used by HotelGallery on the details page.
        ------------------------------------------------------ */

        gallery: [
            himalayanRetreatHero,

            himalayanRetreatRoom1,

            himalayanRetreatRoom2,

            himalayanRetreatRestaurant,

            himalayanRetreatView,
        ],

        /* ------------------------------------------------------
           Pricing
           Single pricing structure used everywhere.
        ------------------------------------------------------ */

        pricing: {
            current: 4999,

            original: 6499,

            currency: "INR",

            discount: 23,

            taxes: "Taxes & fees included",
        },

        /* ------------------------------------------------------
           Rating
        ------------------------------------------------------ */

        rating: {
            score: 9.1,

            reviews: 245,

            stars: 4,

            reviewText: "Excellent",
        },

        /* ------------------------------------------------------
           Availability
        ------------------------------------------------------ */

        availability: {
            roomsLeft: 2,

            status: "Limited Availability",
        },

        /* ------------------------------------------------------
           Property Information
        ------------------------------------------------------ */

        property: {
            guests: 2,

            bedrooms: 1,

            bathrooms: 1,

            area: "320 sq.ft",
        },

        /* ------------------------------------------------------
           Amenities
        ------------------------------------------------------ */

        amenities: [
            "Free WiFi",

            "Breakfast Included",

            "Restaurant",

            "Parking",

            "Mountain View",

            "Room Service",

            "Family Rooms",

            "24 Hour Front Desk",

            "Air Conditioning",

            "Laundry Service",
        ],

        /* ------------------------------------------------------
           Policies
        ------------------------------------------------------ */

        policies: {
            checkIn: "2:00 PM",

            checkOut: "11:00 AM",

            freeCancellation: true,

            breakfastIncluded: true,

            payAtProperty: true,

            cancellation:
                "Free cancellation available up to 24 hours before check-in.",

            children:
                "Children of all ages are welcome.",

            pets:
                "Pets are not allowed.",

            smoking:
                "Smoking is not permitted inside the rooms.",

            payment:
                "Visa, MasterCard, American Express and UPI accepted.",
        },

        /* ------------------------------------------------------
           House Rules
        ------------------------------------------------------ */

        houseRules: [
            "Government approved photo ID required during check-in.",

            "Primary guest must be at least 18 years old.",

            "Outside visitors are allowed until 10:00 PM.",

            "Smoking inside rooms is prohibited.",

            "Pets are not permitted.",

            "Extra beds are subject to availability.",
        ],

        /* ------------------------------------------------------
           Room Types
        ------------------------------------------------------ */

        roomTypes: [
            {
                id: 1,

                name: "Deluxe Mountain View Room",

                image:
                    himalayanRetreatRoom1,

                guests: 2,

                beds: "1 King Bed",

                size: "320 sq.ft",

                price: 4999,

                originalPrice: 6499,

                discount: 23,

                roomsLeft: 2,

                popular: true,

                features: [
                    "Mountain View",

                    "Free WiFi",

                    "Breakfast Included",

                    "Air Conditioning",

                    "Mini Bar",

                    "Smart TV",
                ],
            },

            {
                id: 2,

                name: "Family Suite",

                image:
                    himalayanRetreatRoom2,

                guests: 4,

                beds: "2 Queen Beds",

                size: "520 sq.ft",

                price: 6999,

                originalPrice: 8499,

                discount: 18,

                roomsLeft: 1,

                popular: false,

                features: [
                    "Mountain View",

                    "Family Room",

                    "Free WiFi",

                    "Breakfast Included",

                    "Air Conditioning",

                    "Room Service",
                ],
            },
        ],

        /* ------------------------------------------------------
           About Hotel
        ------------------------------------------------------ */

        about: {
            title: "About The Himalayan Retreat",

            description1:
                "Nestled in the beautiful hills of Darjeeling, The Himalayan Retreat offers an unforgettable blend of luxury, comfort, and breathtaking Himalayan views. Whether you're visiting for a family vacation, honeymoon, or business trip, every stay is designed to create lasting memories.",

            description2:
                "Guests can enjoy elegantly designed rooms, fine dining, wellness facilities, and easy access to Darjeeling's famous attractions including Mall Road, Tiger Hill, Batasia Loop, and the UNESCO World Heritage Himalayan Railway.",

            highlights: [
                "Luxury Property",

                "Walking Distance from Mall Road",

                "Panoramic Mountain Views",

                "Award Winning Restaurant",

                "Ideal for Families & Couples",
            ],
        },

        /* ------------------------------------------------------
           Reviews
        ------------------------------------------------------ */

        reviewSummary: [
            {
                title: "Cleanliness",

                rating: 9.4,
            },

            {
                title: "Comfort",

                rating: 9.2,
            },

            {
                title: "Location",

                rating: 9.7,
            },

            {
                title: "Facilities",

                rating: 9.0,
            },

            {
                title: "Staff",

                rating: 9.6,
            },

            {
                title: "Value for Money",

                rating: 8.9,
            },
        ],

        reviews: [
            {
                id: 1,

                name: "Rahul Sharma",

                country: "India",

                stay: "Family Trip",

                date: "July 2026",

                rating: 10,

                title: "Amazing mountain view and hospitality",

                review:
                    "The hotel exceeded our expectations. The rooms were spotless, the breakfast buffet was delicious, and the mountain view from our balcony was unforgettable. The staff were extremely polite and always ready to help.",

                recommends: true,
            },

            {
                id: 2,

                name: "Emily Johnson",

                country: "United Kingdom",

                stay: "Couple",

                date: "June 2026",

                rating: 9,

                title: "Perfect location",

                review:
                    "Just a short walk from Mall Road. Restaurants, cafés and shopping areas are all nearby. The room was spacious, modern and very comfortable. Highly recommended for couples.",

                recommends: true,
            },

            {
                id: 3,

                name: "Arjun Patel",

                country: "India",

                stay: "Business Trip",

                date: "May 2026",

                rating: 9,

                title: "Excellent service",

                review:
                    "Fast check-in, reliable WiFi, comfortable workspace and excellent room service. Everything was smooth from arrival to departure.",

                recommends: true,
            },
        ],

        /* ------------------------------------------------------
           Nearby Places
        ------------------------------------------------------ */

        nearbyPlaces: [
            {
                category: "Tourist Attractions",

                places: [
                    {
                        name: "Tiger Hill",

                        distance: "7.5 km",

                        travel: "20 min drive",
                    },

                    {
                        name: "Batasia Loop",

                        distance: "2.1 km",

                        travel: "6 min drive",
                    },

                    {
                        name: "Japanese Peace Pagoda",

                        distance: "1.8 km",

                        travel: "25 min walk",
                    },

                    {
                        name: "Padmaja Naidu Himalayan Zoo",

                        distance: "3.2 km",

                        travel: "10 min drive",
                    },
                ],
            },

            {
                category: "Restaurants & Cafés",

                places: [
                    {
                        name: "Glenary's Bakery",

                        distance: "700 m",

                        travel: "8 min walk",
                    },

                    {
                        name: "Keventer's",

                        distance: "500 m",

                        travel: "6 min walk",
                    },

                    {
                        name: "Kunga Restaurant",

                        distance: "850 m",

                        travel: "10 min walk",
                    },

                    {
                        name: "Sonam's Kitchen",

                        distance: "1.1 km",

                        travel: "4 min drive",
                    },
                ],
            },

            {
                category: "Transport",

                places: [
                    {
                        name: "Darjeeling Railway Station",

                        distance: "1.2 km",

                        travel: "5 min drive",
                    },

                    {
                        name: "Darjeeling Bus Stand",

                        distance: "900 m",

                        travel: "12 min walk",
                    },

                    {
                        name: "Bagdogra Airport",

                        distance: "68 km",

                        travel: "2 hrs drive",
                    },
                ],
            },

            {
                category: "Shopping",

                places: [
                    {
                        name: "Mall Road",

                        distance: "350 m",

                        travel: "5 min walk",
                    },

                    {
                        name: "Chowrasta Market",

                        distance: "500 m",

                        travel: "6 min walk",
                    },

                    {
                        name: "Local Handicraft Market",

                        distance: "900 m",

                        travel: "12 min walk",
                    },
                ],
            },
        ],

        /* ------------------------------------------------------
           Map
        ------------------------------------------------------ */

        map: {
            hotelName: "The Himalayan Retreat",

            address:
                "Mall Road, Darjeeling, West Bengal 734101, India",

            latitude: 27.041,

            longitude: 88.266,

            googleMapUrl: "https://maps.google.com/",

            nearby: [
                {
                    title: "Mall Road",

                    distance: "350 m",

                    time: "5 min walk",
                },

                {
                    title: "Darjeeling Railway Station",

                    distance: "1.2 km",

                    time: "5 min drive",
                },

                {
                    title: "Tiger Hill",

                    distance: "7.5 km",

                    time: "20 min drive",
                },

                {
                    title: "Bagdogra Airport",

                    distance: "68 km",

                    time: "2 hrs drive",
                },
            ],
        },

        /* ------------------------------------------------------
           Similar Hotels
        ------------------------------------------------------ */

        similarHotels: [
            {
                id: 2,

                name: "The Himalayan Heights",

                location: "Mall Road, Darjeeling",

                image:
                    "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&auto=format&fit=crop&q=80",

                stars: 5,

                rating: 9.1,

                reviews: 934,

                originalPrice: 7499,

                price: 5999,
            },

            {
                id: 3,

                name: "Royal Heritage Resort",

                location: "Chowrasta, Darjeeling",

                image:
                    "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=1200&auto=format&fit=crop&q=80",

                stars: 4,

                rating: 8.9,

                reviews: 712,

                originalPrice: 6899,

                price: 5299,
            },

            {
                id: 4,

                name: "Mountain View Palace",

                location: "Observatory Hill",

                image:
                    "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&auto=format&fit=crop&q=80",

                stars: 5,

                rating: 9.4,

                reviews: 1450,

                originalPrice: 8499,

                price: 6899,
            },
        ],
    },

    /* ========================================================
       HOTEL 2
    ======================================================== */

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
            blueOceanThumb,

        images: [
            blueOceanHero,

            blueOceanRoom,

            blueOceanRestaurant,

            blueOceanPool,

            blueOceanBeach,
        ],

        gallery: [
            blueOceanHero,

            blueOceanRoom,

            blueOceanRestaurant,

            blueOceanPool,

            blueOceanBeach,
        ],

        pricing: {
            current: 6999,

            original: 8499,

            currency: "INR",

            discount: 18,

            taxes: "Taxes & fees included",
        },

        rating: {
            score: 9.4,

            reviews: 381,

            stars: 5,

            reviewText: "Exceptional",
        },

        availability: {
            roomsLeft: 5,

            status: "Available",
        },

        property: {
            guests: 2,

            bedrooms: 1,

            bathrooms: 1,

            area: "420 sq.ft",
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

            cancellation:
                "Free cancellation available up to 24 hours before check-in.",

            children:
                "Children of all ages are welcome.",

            pets: "Pets are not allowed.",

            smoking:
                "Smoking is not permitted inside the rooms.",

            payment:
                "Visa, MasterCard and UPI accepted.",
        },

        houseRules: [
            "Government approved photo ID required during check-in.",

            "Primary guest must be at least 18 years old.",

            "Smoking inside rooms is prohibited.",

            "Pets are not permitted.",
        ],

        roomTypes: [
            {
                id: 1,

                name: "Ocean View Room",

                image:
                    blueOceanRoom,

                guests: 2,

                beds: "King Bed",

                size: "420 sq.ft",

                price: 6999,

                originalPrice: 8499,

                discount: 18,

                roomsLeft: 5,

                popular: true,

                features: [
                    "Ocean View",

                    "Free WiFi",

                    "Breakfast Included",

                    "Beach Access",

                    "Air Conditioning",
                ],
            },

            {
                id: 2,

                name: "Luxury Suite",

                image:
                    blueOceanRoom,

                guests: 4,

                beds: "King Bed + Sofa Bed",

                size: "650 sq.ft",

                price: 9999,

                originalPrice: 11999,

                discount: 17,

                roomsLeft: 2,

                popular: true,

                features: [
                    "Sea View",

                    "Living Room",

                    "Breakfast Included",

                    "Private Balcony",

                    "Room Service",
                ],
            },
        ],

        about: {
            title: "About Blue Ocean Resort",

            description1:
                "Blue Ocean Resort is a premium beachside property in Puri offering comfortable accommodation, excellent dining and easy access to the beach.",

            description2:
                "Guests can enjoy panoramic sea views, swimming facilities, spa services and family-friendly rooms.",

            highlights: [
                "Beachside Location",

                "Sea View Rooms",

                "Swimming Pool",

                "Family Friendly",

                "Premium Dining",
            ],
        },

        reviews: [],

        reviewSummary: [],

        nearbyPlaces: [
            {
                category: "Tourist Attractions",

                places: [
                    {
                        name: "Puri Beach",

                        distance: "100 m",

                        travel: "2 min walk",
                    },

                    {
                        name: "Jagannath Temple",

                        distance: "2 km",

                        travel: "8 min drive",
                    },
                ],
            },

            {
                category: "Transport",

                places: [
                    {
                        name: "Puri Railway Station",

                        distance: "3 km",

                        travel: "12 min drive",
                    },
                ],
            },
        ],

        map: {
            hotelName: "Blue Ocean Resort",

            address: "Marine Drive Road, Puri, Odisha",

            latitude: 19.8135,

            longitude: 85.8312,

            googleMapUrl: "https://maps.google.com/",

            nearby: [
                {
                    title: "Puri Beach",

                    distance: "100 m",

                    time: "2 min walk",
                },

                {
                    title: "Jagannath Temple",

                    distance: "2 km",

                    time: "8 min drive",
                },
            ],
        },

        similarHotels: [],
    },

    /* ========================================================
       HOTEL 3
    ======================================================== */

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
            greenValleyThumb,

        images: [
            greenValleyHero,

            greenValleyRoom,

            greenValleyDining,

            greenValleyGarden,
        ],

        gallery: [
            greenValleyHero,

            greenValleyRoom,

            greenValleyDining,

            greenValleyGarden,
        ],

        pricing: {
            current: 3299,

            original: 3999,

            currency: "INR",

            discount: 18,

            taxes: "Taxes & fees included",
        },

        rating: {
            score: 8.8,

            reviews: 172,

            stars: 3,

            reviewText: "Very Good",
        },

        availability: {
            roomsLeft: 4,

            status: "Available",
        },

        property: {
            guests: 2,

            bedrooms: 1,

            bathrooms: 1,

            area: "280 sq.ft",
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

            cancellation:
                "Cancellation charges may apply depending on the booking.",

            children:
                "Children of all ages are welcome.",

            pets: "Pets are not allowed.",

            smoking:
                "Smoking is not permitted inside the rooms.",

            payment: "UPI and major cards accepted.",
        },

        houseRules: [
            "Government approved photo ID required during check-in.",

            "Primary guest must be at least 18 years old.",

            "Smoking inside rooms is prohibited.",

            "Pets are not permitted.",
        ],

        roomTypes: [
            {
                id: 1,

                name: "Standard Room",

                image:
                    greenValleyRoom,

                guests: 2,

                beds: "Queen Bed",

                size: "280 sq.ft",

                price: 3299,

                originalPrice: 3999,

                discount: 18,

                roomsLeft: 4,

                popular: true,

                features: [
                    "Mountain View",

                    "Free WiFi",

                    "Breakfast Included",

                    "Garden Access",
                ],
            },
        ],

        about: {
            title: "About Green Valley Homestay",

            description1:
                "Green Valley Homestay offers a comfortable family-operated stay surrounded by the beautiful mountains of Gangtok.",

            description2:
                "Guests can enjoy homemade local cuisine, peaceful surroundings and easy access to MG Marg.",

            highlights: [
                "Family Operated",

                "Mountain Views",

                "Homemade Food",

                "Peaceful Location",

                "Great for Families",
            ],
        },

        reviews: [],

        reviewSummary: [],

        nearbyPlaces: [
            {
                category: "Tourist Attractions",

                places: [
                    {
                        name: "MG Marg",

                        distance: "1 km",

                        travel: "5 min drive",
                    },

                    {
                        name: "Rumtek Monastery",

                        distance: "22 km",

                        travel: "45 min drive",
                    },
                ],
            },
        ],

        map: {
            hotelName: "Green Valley Homestay",

            address: "MG Marg Road, Gangtok, Sikkim",

            latitude: 27.3389,

            longitude: 88.6065,

            googleMapUrl: "https://maps.google.com/",

            nearby: [
                {
                    title: "MG Marg",

                    distance: "1 km",

                    time: "5 min drive",
                },

                {
                    title: "Rumtek Monastery",

                    distance: "22 km",

                    time: "45 min drive",
                },
            ],
        },

        similarHotels: [],
    },

    /* ========================================================
       HOTEL 4
    ======================================================== */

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
            royalPalaceThumb,

        images: [
            royalPalaceHero,

            royalPalaceRoom,

            royalPalaceLobby,

            royalPalacePool,

            royalPalaceSPA,
        ],

        gallery: [
            royalPalaceHero,

            royalPalaceRoom,

            royalPalaceLobby,

            royalPalacePool,

            royalPalaceSPA,
        ],

        pricing: {
            current: 8999,

            original: 10999,

            currency: "INR",

            discount: 18,

            taxes: "Taxes & fees included",
        },

        rating: {
            score: 9.5,

            reviews: 521,

            stars: 5,

            reviewText: "Exceptional",
        },

        availability: {
            roomsLeft: 1,

            status: "Almost Sold Out",
        },

        property: {
            guests: 2,

            bedrooms: 1,

            bathrooms: 1,

            area: "480 sq.ft",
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

            cancellation:
                "Free cancellation available up to 24 hours before check-in.",

            children:
                "Children of all ages are welcome.",

            pets: "Pets are not allowed.",

            smoking:
                "Smoking is not permitted inside the rooms.",

            payment:
                "Visa, MasterCard, American Express and UPI accepted.",
        },

        houseRules: [
            "Government approved photo ID required during check-in.",

            "Primary guest must be at least 18 years old.",

            "Primary guest must be at least 18 years old.",

            "Smoking inside rooms is prohibited.",

            "Pets are not permitted.",
        ],

        roomTypes: [
            {
                id: 1,

                name: "Royal Deluxe Room",

                image:
                    royalPalaceRoom,

                guests: 2,

                beds: "King Bed",

                size: "480 sq.ft",

                price: 8999,

                originalPrice: 10999,

                discount: 18,

                roomsLeft: 1,

                popular: true,

                features: [
                    "Royal Interior",

                    "King Bed",

                    "Free WiFi",

                    "Breakfast Included",

                    "Room Service",
                ],
            },

            {
                id: 2,

                name: "Royal Suite",

                image:
                    royalPalaceRoom,

                guests: 4,

                beds: "King Bed + Living Room",

                size: "720 sq.ft",

                price: 12999,

                originalPrice: 15999,

                discount: 19,

                roomsLeft: 1,

                popular: true,

                features: [
                    "Living Room",

                    "Royal Interior",

                    "Spa Access",

                    "Breakfast Included",

                    "Room Service",
                ],
            },
        ],

        about: {
            title: "About Royal Palace Hotel",

            description1:
                "Royal Palace Hotel combines traditional Rajasthani architecture with modern luxury in the heart of Jaipur.",

            description2:
                "Guests can enjoy elegant rooms, fine dining, spa facilities and convenient access to Jaipur's famous attractions.",

            highlights: [
                "Heritage Property",

                "Royal Architecture",

                "Luxury Rooms",

                "Spa",

                "Fine Dining",
            ],
        },

        reviews: [],

        reviewSummary: [],

        nearbyPlaces: [
            {
                category: "Tourist Attractions",

                places: [
                    {
                        name: "Hawa Mahal",

                        distance: "2 km",

                        travel: "8 min drive",
                    },

                    {
                        name: "City Palace",

                        distance: "3 km",

                        travel: "10 min drive",
                    },

                    {
                        name: "Jantar Mantar",

                        distance: "3 km",

                        travel: "10 min drive",
                    },
                ],
            },
        ],

        map: {
            hotelName: "Royal Palace Hotel",

            address: "MI Road, Jaipur, Rajasthan",

            latitude: 26.9124,

            longitude: 75.7873,

            googleMapUrl: "https://maps.google.com/",

            nearby: [
                {
                    title: "Hawa Mahal",

                    distance: "2 km",

                    time: "8 min drive",
                },

                {
                    title: "City Palace",

                    distance: "3 km",

                    time: "10 min drive",
                },
            ],
        },

        similarHotels: [],
    },

    /* ========================================================
       HOTEL 5
    ======================================================== */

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
            forestViewThumb,

        images: [
            forestViewHero,

            forestViewRoom,

            forestViewGarden,

            forestViewView,
        ],

        gallery: [
            forestViewHero,

            forestViewRoom,

            forestViewGarden,

            forestViewView,
        ],

        pricing: {
            current: 4599,

            original: 5599,

            currency: "INR",

            discount: 18,

            taxes: "Taxes & fees included",
        },

        rating: {
            score: 8.9,

            reviews: 204,

            stars: 4,

            reviewText: "Very Good",
        },

        availability: {
            roomsLeft: 3,

            status: "Available",
        },

        property: {
            guests: 2,

            bedrooms: 1,

            bathrooms: 1,

            area: "300 sq.ft",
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

            cancellation:
                "Free cancellation available up to 24 hours before check-in.",

            children:
                "Children of all ages are welcome.",

            pets: "Pets are not allowed.",

            smoking:
                "Smoking is not permitted inside the rooms.",

            payment:
                "UPI and major cards accepted.",
        },

        houseRules: [
            "Government approved photo ID required during check-in.",

            "Primary guest must be at least 18 years old.",

            "Smoking inside rooms is prohibited.",

            "Pets are not permitted.",
        ],

        roomTypes: [
            {
                id: 1,

                name: "Garden Cottage",

                image:
                    forestViewRoom,

                guests: 2,

                beds: "Queen Bed",

                size: "300 sq.ft",

                price: 4599,

                originalPrice: 5599,

                discount: 18,

                roomsLeft: 3,

                popular: true,

                features: [
                    "Garden View",

                    "Free WiFi",

                    "Parking",

                    "Campfire",

                    "Nature View",
                ],
            },
        ],

        about: {
            title: "About Forest View Cottage",

            description1:
                "Forest View Cottage offers a peaceful nature retreat surrounded by lush greenery in Coorg.",

            description2:
                "Guests can relax in comfortable cottages, enjoy beautiful gardens and explore nearby waterfalls and viewpoints.",

            highlights: [
                "Nature Retreat",

                "Garden",

                "Forest Views",

                "Campfire",

                "Peaceful Location",
            ],
        },

        reviews: [],

        reviewSummary: [],

        nearbyPlaces: [
            {
                category: "Tourist Attractions",

                places: [
                    {
                        name: "Abbey Falls",

                        distance: "8 km",

                        travel: "20 min drive",
                    },

                    {
                        name: "Raja's Seat",

                        distance: "5 km",

                        travel: "15 min drive",
                    },
                ],
            },
        ],

        map: {
            hotelName: "Forest View Cottage",

            address: "Madikeri Road, Coorg, Karnataka",

            latitude: 12.4244,

            longitude: 75.7382,

            googleMapUrl: "https://maps.google.com/",

            nearby: [
                {
                    title: "Abbey Falls",

                    distance: "8 km",

                    time: "20 min drive",
                },

                {
                    title: "Raja's Seat",

                    distance: "5 km",

                    time: "15 min drive",
                },
            ],
        },

        similarHotels: [],
    },

    /* ========================================================
       HOTEL 6
    ======================================================== */

    {
        id: 6,

        slug: "lake-view-residency",

        name: "Lake View Residency",

        category: "Premium Lake View Hotel",

        type: "Hotel",

        featured: false,

        metaTitle:
            "Lake View Residency | Lake View Hotel in Udaipur | TravelMate",

        metaDescription:
            "Stay at Lake View Residency in Udaipur with beautiful lake views, modern rooms, complimentary breakfast and flexible booking options.",

        canonical: "/hotels/lake-view-residency",

        shortDescription:
            "Elegant lakeside hotel offering peaceful stays with scenic lake views.",

        description:
            "Lake View Residency provides spacious accommodation overlooking Udaipur's beautiful lakes. Enjoy comfortable rooms, delicious dining and easy access to the city's famous attractions.",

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

        thumbnail:
            lakeViewThumb,

        images: [
            lakeViewHero,

            lakeViewRoom1,

            lakeViewRoom2,

            lakeViewRestaurant,

            lakeViewLakeView,
        ],

        gallery: [
            lakeViewHero,

            lakeViewRoom1,

            lakeViewRoom2,

            lakeViewRestaurant,

            lakeViewLakeView,
        ],

        pricing: {
            current: 5499,

            original: 6999,

            currency: "INR",

            discount: 21,

            taxes: "Taxes & fees included",
        },

        rating: {
            score: 9.0,

            reviews: 289,

            stars: 4,

            reviewText: "Excellent",
        },

        availability: {
            roomsLeft: 6,

            status: "Available",
        },

        property: {
            guests: 2,

            bedrooms: 1,

            bathrooms: 1,

            area: "340 sq.ft",
        },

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

        policies: {
            checkIn: "2:00 PM",

            checkOut: "11:00 AM",

            freeCancellation: true,

            breakfastIncluded: true,

            payAtProperty: true,

            cancellation:
                "Free cancellation available up to 24 hours before check-in.",

            children:
                "Children of all ages are welcome.",

            pets: "Pets are not allowed.",

            smoking:
                "Smoking is not permitted inside the rooms.",

            payment:
                "Visa, MasterCard and UPI accepted.",
        },

        houseRules: [
            "Government approved photo ID required during check-in.",

            "Primary guest must be at least 18 years old.",

            "Smoking inside rooms is prohibited.",

            "Pets are not permitted.",
        ],

        roomTypes: [
            {
                id: 1,

                name: "Deluxe Lake View Room",

                image:
                    lakeViewRoom1,

                guests: 2,

                beds: "King Bed",

                size: "340 sq.ft",

                price: 5499,

                originalPrice: 6999,

                discount: 21,

                roomsLeft: 6,

                popular: true,

                features: [
                    "Lake View",

                    "King Bed",

                    "Free WiFi",

                    "Breakfast Included",

                    "Room Service",
                ],
            },

            {
                id: 2,

                name: "Executive Suite",

                image:
                    lakeViewRoom2,

                guests: 4,

                beds: "King Bed + Sofa Bed",

                size: "520 sq.ft",

                price: 7999,

                originalPrice: 9499,

                discount: 16,

                roomsLeft: 2,

                popular: false,

                features: [
                    "Lake View",

                    "Living Area",

                    "Breakfast Included",

                    "Room Service",

                    "Free WiFi",
                ],
            },
        ],

        about: {
            title: "About Lake View Residency",

            description1:
                "Lake View Residency provides comfortable accommodation overlooking Udaipur's beautiful lakes.",

            description2:
                "Guests can enjoy peaceful lake views, comfortable rooms, delicious dining and convenient access to the city's major attractions.",

            highlights: [
                "Lake View",

                "Peaceful Location",

                "Modern Rooms",

                "Restaurant",

                "Airport Transfer",
            ],
        },

        reviews: [],

        reviewSummary: [],

        nearbyPlaces: [
            {
                category: "Tourist Attractions",

                places: [
                    {
                        name: "Fateh Sagar Lake",

                        distance: "200 m",

                        travel: "3 min walk",
                    },

                    {
                        name: "City Palace",

                        distance: "4 km",

                        travel: "15 min drive",
                    },

                    {
                        name: "Lake Pichola",

                        distance: "3 km",

                        travel: "12 min drive",
                    },
                ],
            },

            {
                category: "Transport",

                places: [
                    {
                        name: "Udaipur Railway Station",

                        distance: "5 km",

                        travel: "18 min drive",
                    },
                ],
            },
        ],

        map: {
            hotelName: "Lake View Residency",

            address:
                "Fateh Sagar Road, Udaipur, Rajasthan",

            latitude: 24.5854,

            longitude: 73.7125,

            googleMapUrl: "https://maps.google.com/",

            nearby: [
                {
                    title: "Fateh Sagar Lake",

                    distance: "200 m",

                    time: "3 min walk",
                },

                {
                    title: "City Palace",

                    distance: "4 km",

                    time: "15 min drive",
                },

                {
                    title: "Lake Pichola",

                    distance: "3 km",

                    time: "12 min drive",
                },
            ],
        },

        similarHotels: [],
    },
];

/* ==========================================================
   EXPORT
========================================================== */

export default hotels;