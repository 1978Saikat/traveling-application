/* ==========================================================
   homestays.js

   Purpose:
   --------
   Stores Homestay data.

   Future Backend:
   ---------------
   Will be replaced by MongoDB/API data.

========================================================== */

const homestays = [
    {
        /* ======================================
           Basic Information
        ====================================== */
        id: 1,

        slug: "himalayan-family-homestay",

        name: "Himalayan Family Homestay",

        shortDescription:
            "Experience authentic Himalayan hospitality with breathtaking mountain views and home-cooked meals.",

        description:
            "Nestled in the hills of Darjeeling, this family-operated homestay offers comfortable rooms, traditional cuisine, and an unforgettable local experience.",

        type: "Entire Home",

        featured: true,

        /* ------------------------------------------------------
           SEO
        ------------------------------------------------------ */

        metaTitle:
            "Himalayan Family Homestay | Entire Home in Darjeeling | TravelMate",

        metaDescription:
            "Nestled in the hills of Darjeeling, this family-operated homestay offers comfortable rooms, traditional cuisine, and an unforgettable local experience.",

        canonical: "/homestays/himalayan-family-homestay",

        /* ======================================
           Location
        ====================================== */

        location: {
            city: "Darjeeling",
            state: "West Bengal",
            country: "India",
            address: "Lebong Cart Road",
            pincode: "734101",

            coordinates: {
                latitude: 27.041,
                longitude: 88.266,
            },
        },

        /* ======================================
           Images
        ====================================== */

        thumbnail:
            "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=900&auto=format&fit=crop&q=80",

        gallery: [
            "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=900",
            "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=900",
            "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=900",
        ],
        
        images: [
            "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=900",
            "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=900",
            "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=900",
        ],

        /* ======================================
           Host
        ====================================== */

        host: {
            name: "Anita Rai",
            experience: "12 Years",
            verified: true,
            languages: [
                "English",
                "Hindi",
                "Nepali",
            ],
        },

        /* ======================================
           Pricing
        ====================================== */

        pricing: {
            current: 2899,
            original: 3599,
            currency: "INR",
        },

        /* ======================================
           Rating
        ====================================== */

        rating: {
            score: 9.4,
            reviews: 186,
            stars: 4,
        },

        /* ======================================
           Capacity
        ====================================== */

        capacity: {
            guests: 4,
            bedrooms: 2,
            beds: 2,
            bathrooms: 2,
        },

        /* ======================================
           Amenities
        ====================================== */

        amenities: [
            "Mountain View",
            "Free WiFi",
            "Home Cooked Meals",
            "Bonfire",
            "Garden",
            "Parking",
            "Kitchen",
            "Hot Water",
        ],

        /* ======================================
           Experiences
        ====================================== */

        experiences: [
            "Tea Garden Walk",
            "Village Tour",
            "Campfire",
            "Local Food Experience",
        ],

        /* ======================================
           Policies
        ====================================== */

        policies: {
            freeCancellation: true,
            breakfastIncluded: true,
            payAtProperty: true,
            petsAllowed: true,
            smokingAllowed: false,
        },
    },

    {
        id: 2,

        slug: "green-valley-farmstay",

        name: "Green Valley Farmstay",

        shortDescription:
            "Relax in the lap of nature surrounded by coffee plantations and fresh mountain air.",

        description:
            "A peaceful farmstay offering organic food, plantation walks, and traditional village experiences.",

        type: "Private Room",

        featured: true,

        /* ------------------------------------------------------
           SEO
        ------------------------------------------------------ */

        metaTitle:
            "Green Valley Farmstay | Private Room in Coorg | TravelMate",

        metaDescription:
            "A peaceful farmstay offering organic food, plantation walks, and traditional village experiences.",

        canonical: "/homestays/green-valley-farmstay",

        location: {
            city: "Coorg",
            state: "Karnataka",
            country: "India",

            address: "Madikeri Road",

            pincode: "571201",

            coordinates: {
                latitude: 12.337,
                longitude: 75.806,
            },
        },

        thumbnail:
            "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=900&auto=format&fit=crop&q=80",

        gallery: [
            "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=900",
            "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=900",
            "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=900",
        ],

        host: {
            name: "Joseph D'Souza",
            experience: "8 Years",
            verified: true,
            languages: [
                "English",
                "Kannada",
                "Hindi",
            ],
        },

        pricing: {
            current: 3499,
            original: 4299,
            currency: "INR",
        },

        rating: {
            score: 9.2,
            reviews: 142,
            stars: 4,
        },

        capacity: {
            guests: 3,
            bedrooms: 1,
            beds: 2,
            bathrooms: 1,
        },

        amenities: [
            "Coffee Estate",
            "WiFi",
            "Breakfast",
            "Parking",
            "Garden",
            "Kitchen",
            "Hot Water",
        ],

        experiences: [
            "Coffee Plantation Walk",
            "Bird Watching",
            "Nature Trek",
        ],

        policies: {
            freeCancellation: true,
            breakfastIncluded: true,
            payAtProperty: true,
            petsAllowed: false,
            smokingAllowed: false,
        },
    },

    {
        id: 3,

        slug: "river-side-heritage-home",

        name: "River Side Heritage Home",

        shortDescription:
            "Traditional riverside home offering cultural experiences and peaceful surroundings.",

        description:
            "Stay with a welcoming local family and discover authentic village life, regional cuisine, and scenic river views.",

        type: "Entire Home",

        featured: false,

        /* ------------------------------------------------------
           SEO
        ------------------------------------------------------ */

        metaTitle:
            "River Side Heritage Home | Entire Home in Majuli | TravelMate",

        metaDescription:
            "Stay with a welcoming local family and discover authentic village life, regional cuisine, and scenic river views.",

        canonical: "/homestays/river-side-heritage-home",

        location: {
            city: "Majuli",
            state: "Assam",
            country: "India",

            address: "Kamalabari",

            pincode: "785106",

            coordinates: {
                latitude: 26.951,
                longitude: 94.166,
            },
        },

        thumbnail:
            "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=900&auto=format&fit=crop&q=80",

        gallery: [
            "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=900",
            "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=900",
            "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=900",
        ],

        host: {
            name: "Bhaben Bora",
            experience: "15 Years",
            verified: true,
            languages: [
                "Assamese",
                "Hindi",
                "English",
            ],
        },

        pricing: {
            current: 2599,
            original: 3199,
            currency: "INR",
        },

        rating: {
            score: 9.0,
            reviews: 98,
            stars: 4,
        },

        capacity: {
            guests: 5,
            bedrooms: 2,
            beds: 3,
            bathrooms: 2,
        },

        amenities: [
            "River View",
            "Breakfast",
            "Parking",
            "Garden",
            "WiFi",
        ],

        experiences: [
            "Cultural Tour",
            "Boat Ride",
            "Village Walk",
        ],

        policies: {
            freeCancellation: false,
            breakfastIncluded: true,
            payAtProperty: true,
            petsAllowed: true,
            smokingAllowed: false,
        },
    },
];

export default homestays;