const hotelDetails = {
    id: 1,

    slug: "the-himalayan-retreat",

    name: "The Himalayan Retreat",

    location: "Mall Road, Darjeeling, West Bengal",

    address:
        "The Himalayan Retreat, Mall Road, Darjeeling, West Bengal 734101, India",

    city: "Darjeeling",

    state: "West Bengal",

    country: "India",

    postalCode: "734101",

    coordinates: {
        latitude: 27.041,
        longitude: 88.266,
    },

    category: "Luxury Hotel",

    type: "Hotel",

    stars: 5,

    rating: 9.2,

    totalReviews: 1284,

    reviewText: "Excellent",

    startingPrice: 12499,

    originalPrice: 15999,

    discount: 22,

    taxes: "Taxes & fees included",

    checkIn: "2:00 PM",

    checkOut: "11:00 AM",

    guests: 2,

    bedrooms: 1,

    bathrooms: 1,

    area: "320 sq.ft",

    heroDescription:
        "Experience luxury in the heart of Darjeeling with breathtaking Himalayan views, elegant rooms, premium dining, and world-class hospitality.",

    gallery: [
        {
            id: 1,
            image:
                "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1400&auto=format&fit=crop&q=80",
        },

        {
            id: 2,
            image:
                "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=1400&auto=format&fit=crop&q=80",
        },

        {
            id: 3,
            image:
                "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1400&auto=format&fit=crop&q=80",
        },

        {
            id: 4,
            image:
                "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1400&auto=format&fit=crop&q=80",
        },

        {
            id: 5,
            image:
                "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1400&auto=format&fit=crop&q=80",
        },
    ],

    amenities: [
        "Free WiFi",
        "Free Parking",
        "Restaurant",
        "Spa & Wellness",
        "Swimming Pool",
        "Fitness Center",
        "Mountain View",
        "Room Service",
        "Airport Shuttle",
        "Family Rooms",
        "Bar",
        "24 Hour Front Desk",
        "Laundry Service",
        "Business Centre",
        "Breakfast Included",
        "Air Conditioning",
    ],

    about: {
        title: "About The Himalayan Retreat",

        description1:
            "Nestled in the beautiful hills of Darjeeling, The Himalayan Retreat offers an unforgettable blend of luxury, comfort, and breathtaking Himalayan views. Whether you're visiting for a family vacation, honeymoon, or business trip, every stay is designed to create lasting memories.",

        description2:
            "Guests can enjoy elegantly designed rooms, fine dining, wellness facilities, and easy access to Darjeeling's famous attractions including Mall Road, Tiger Hill, Batasia Loop, and the UNESCO World Heritage Himalayan Railway.",

        highlights: [
            "Luxury 5-Star Property",
            "Walking Distance from Mall Road",
            "Panoramic Mountain Views",
            "Award Winning Restaurant",
            "Spa & Wellness Centre",
            "Ideal for Families & Couples",
        ],
    },
    booking: {
        startingPrice: 12499,
        originalPrice: 15999,
        discount: 22,
        taxes: "Taxes & fees included",
        breakfast: true,
        freeCancellation: true,
        payAtHotel: false,
        roomsLeft: 2,
        checkIn: "2:00 PM",
        checkOut: "11:00 AM",
    },

    rooms: [
        {
            id: 1,
            name: "Deluxe Mountain View Room",
            image:
                "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=1200&auto=format&fit=crop&q=80",

            bed: "1 King Bed",
            guests: "2 Guests",
            size: "320 sq.ft",

            price: 12499,
            originalPrice: 15999,
            discount: 22,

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

            name: "Premium Valley View Room",

            image:
                "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1200&auto=format&fit=crop&q=80",

            bed: "1 Queen Bed",

            guests: "2 Guests",

            size: "350 sq.ft",

            price: 14999,

            originalPrice: 18499,

            discount: 19,

            roomsLeft: 4,

            popular: false,

            features: [
                "Private Balcony",
                "Valley View",
                "Breakfast Included",
                "Mini Bar",
                "Coffee Machine",
                "Free WiFi",
            ],
        },

        {
            id: 3,

            name: "Executive Family Suite",

            image:
                "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&auto=format&fit=crop&q=80",

            bed: "2 Double Beds",

            guests: "4 Guests",

            size: "520 sq.ft",

            price: 19999,

            originalPrice: 24999,

            discount: 20,

            roomsLeft: 1,

            popular: true,

            features: [
                "Living Room",
                "Mountain View",
                "2 Bathrooms",
                "Breakfast Included",
                "Mini Bar",
                "Free WiFi",
            ],
        },
    ],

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

    map: {
        hotelName: "The Himalayan Retreat",

        address:
            "Mall Road, Darjeeling, West Bengal 734101, India",

        latitude: 27.041,

        longitude: 88.266,

        googleMapUrl:
            "https://maps.google.com/",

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

    policies: {
        checkIn: "2:00 PM",

        checkOut: "11:00 AM",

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

    houseRules: [
        "Government approved photo ID required during check-in.",
        "Primary guest must be at least 18 years old.",
        "Outside visitors are allowed until 10:00 PM.",
        "Smoking inside rooms is prohibited.",
        "Pets are not permitted.",
        "Extra beds are subject to availability.",
    ],

    faqs: [
        {
            question: "Is breakfast included?",

            answer:
                "Breakfast is included with selected room packages.",
        },

        {
            question: "Does the hotel provide airport transfers?",

            answer:
                "Yes, airport transfers are available at an additional charge.",
        },

        {
            question: "Is parking available?",

            answer:
                "Yes, complimentary on-site parking is available for guests.",
        },

        {
            question: "Does the hotel have free WiFi?",

            answer:
                "Yes, high-speed WiFi is available throughout the property.",
        },
    ],
};

export default hotelDetails;
