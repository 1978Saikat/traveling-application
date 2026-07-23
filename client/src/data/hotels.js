const hotels = [
    {
        id: 1,
        name: "The Himalayan Retreat",
        location: "Darjeeling, West Bengal",
        image:
            "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=900&auto=format&fit=crop&q=80",

        price: 4999,
        originalPrice: 6499,

        rating: 9.1,
        reviews: 245,
        stars: 4,

        photos: 18,
        availability: 2,

        type: "Hotel",

        amenities: [
            "Free WiFi",
            "Breakfast",
            "Parking",
            "Restaurant",
            "Mountain View",
        ],

        freeCancellation: true,
        breakfastIncluded: true,
        payAtProperty: true,

        featured: true,
    },

    {
        id: 2,
        name: "Blue Ocean Resort",
        location: "Puri, Odisha",
        image:
            "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=900&auto=format&fit=crop&q=80",

        price: 6999,
        originalPrice: 8499,

        rating: 9.4,
        reviews: 381,
        stars: 5,

        photos: 27,
        availability: 5,

        type: "Resort",

        amenities: [
            "Pool",
            "Free WiFi",
            "Breakfast",
            "Restaurant",
            "Beach Access",
        ],

        freeCancellation: true,
        breakfastIncluded: true,
        payAtProperty: false,

        featured: true,
    },

    {
        id: 3,
        name: "Green Valley Homestay",
        location: "Gangtok, Sikkim",
        image:
            "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=900&auto=format&fit=crop&q=80",

        price: 3299,
        originalPrice: 3999,

        rating: 8.8,
        reviews: 172,
        stars: 3,

        photos: 12,
        availability: 4,

        type: "Homestay",

        amenities: [
            "Free WiFi",
            "Parking",
            "Garden",
            "Breakfast",
        ],

        freeCancellation: false,
        breakfastIncluded: true,
        payAtProperty: true,

        featured: false,
    },

    {
        id: 4,
        name: "Royal Palace Hotel",
        location: "Jaipur, Rajasthan",
        image:
            "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=900&auto=format&fit=crop&q=80",

        price: 8999,
        originalPrice: 10999,

        rating: 9.5,
        reviews: 521,
        stars: 5,

        photos: 31,
        availability: 1,

        type: "Luxury Hotel",

        amenities: [
            "Spa",
            "Pool",
            "Restaurant",
            "Gym",
            "Free WiFi",
        ],

        freeCancellation: true,
        breakfastIncluded: true,
        payAtProperty: false,

        featured: true,
    },

    {
        id: 5,
        name: "Forest View Cottage",
        location: "Coorg, Karnataka",
        image:
            "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=900&auto=format&fit=crop&q=80",

        price: 4599,
        originalPrice: 5599,

        rating: 8.9,
        reviews: 204,
        stars: 4,

        photos: 16,
        availability: 3,

        type: "Cottage",

        amenities: [
            "Free WiFi",
            "Garden",
            "Parking",
            "Breakfast",
        ],

        freeCancellation: true,
        breakfastIncluded: false,
        payAtProperty: true,

        featured: false,
    },

    {
        id: 6,
        name: "Lake View Residency",
        location: "Udaipur, Rajasthan",
        image:
            "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=900&auto=format&fit=crop&q=80",

        price: 5499,
        originalPrice: 6999,

        rating: 9.0,
        reviews: 289,
        stars: 4,

        photos: 20,
        availability: 6,

        type: "Hotel",

        amenities: [
            "Restaurant",
            "Free WiFi",
            "Parking",
            "Lake View",
        ],

        freeCancellation: true,
        breakfastIncluded: true,
        payAtProperty: true,

        featured: false,
    },
];

export default hotels;