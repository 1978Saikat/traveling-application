/* ==========================================================
   Food Packages Data

   Purpose:
   --------
   Static food and culinary experience data used by:

   • FoodPackages.jsx
   • FoodSearch.jsx
   • FoodFilters.jsx
   • FoodSort.jsx
   • FoodGrid.jsx
   • FoodCard.jsx
   • FeaturedFood.jsx

   Important:
   ----------
   Food packages are ADD-ON services.

   They are not independently bookable in the current
   application architecture.

   Hotel and Homestay booking remain the core booking flow.
========================================================== */


/* ==========================================================
   Food Packages
========================================================== */

const foodPackages = [
    {
        id: "zenirh",

        slug: "authentic-bengali-food-experience-kolkata",

        name: "Authentic Bengali Food Experience",

        destination: "Kolkata, West Bengal",

        image:
            "/images/food/bengali-food.jpg",

        gallery: [
            "/images/food/bengali-food-1.jpg",
            "/images/food/bengali-food-2.jpg",
            "/images/food/bengali-food-3.jpg",
        ],

        cuisine: "Bengali",

        mealType: "Lunch",

        price: {
            current: 899,
            original: 1099,
            currency: "INR",
        },

        rating: {
            score: 4.8,
            reviews: 124,
        },

        duration: "2 Hours",

        guests: {
            min: 1,
            max: 8,
        },

        dietaryOptions: [
            "Vegetarian",
            "Non-Vegetarian",
        ],

        includedMeals: [
            "Starter",
            "Main Course",
            "Dessert",
        ],

        highlights: [
            "Traditional Bengali cuisine",
            "Authentic local recipes",
            "Local dining experience",
        ],

        description:
            "Enjoy an authentic Bengali culinary experience featuring traditional local recipes and flavors.",

        featured: true,

        freeCancellation: true,

        instantConfirmation: true,
    },

    {
        id: "mbzlso",

        slug: "north-indian-thali-experience-delhi",

        name: "North Indian Thali Experience",

        destination: "New Delhi, Delhi",

        image:
            "/images/food/north-indian-thali.jpg",

        gallery: [
            "/images/food/north-indian-thali-1.jpg",
            "/images/food/north-indian-thali-2.jpg",
            "/images/food/north-indian-thali-3.jpg",
        ],

        cuisine: "North Indian",

        mealType: "Lunch",

        price: {
            current: 749,
            original: 899,
            currency: "INR",
        },

        rating: {
            score: 4.7,
            reviews: 98,
        },

        duration: "1.5 Hours",

        guests: {
            min: 1,
            max: 8,
        },

        dietaryOptions: [
            "Vegetarian",
            "Non-Vegetarian",
            "Jain Options",
        ],

        includedMeals: [
            "Thali",
            "Dessert",
            "Beverage",
        ],

        highlights: [
            "Traditional North Indian thali",
            "Multiple regional dishes",
            "Authentic Indian flavors",
        ],

        description:
            "Experience a traditional North Indian thali featuring a variety of regional dishes and flavors.",

        featured: true,

        freeCancellation: true,

        instantConfirmation: true,
    },

    {
        id: "pfb492",

        slug: "rajasthani-royal-dining-jaipur",

        name: "Rajasthani Royal Dining Experience",

        destination: "Jaipur, Rajasthan",

        image:
            "/images/food/rajasthani-dining.jpg",

        gallery: [
            "/images/food/rajasthani-dining-1.jpg",
            "/images/food/rajasthani-dining-2.jpg",
            "/images/food/rajasthani-dining-3.jpg",
        ],

        cuisine: "Rajasthani",

        mealType: "Dinner",

        price: {
            current: 1299,
            original: 1599,
            currency: "INR",
        },

        rating: {
            score: 4.9,
            reviews: 156,
        },

        duration: "2.5 Hours",

        guests: {
            min: 2,
            max: 12,
        },

        dietaryOptions: [
            "Vegetarian",
            "Non-Vegetarian",
        ],

        includedMeals: [
            "Traditional Rajasthani Thali",
            "Dessert",
            "Beverage",
        ],

        highlights: [
            "Royal Rajasthani dining",
            "Traditional local cuisine",
            "Cultural dining atmosphere",
        ],

        description:
            "Enjoy a royal Rajasthani dining experience with traditional cuisine and authentic local flavors.",

        featured: true,

        freeCancellation: true,

        instantConfirmation: true,
    },

    {
        id: "duqka9",

        slug: "south-indian-breakfast-experience-chennai",

        name: "Traditional South Indian Breakfast",

        destination: "Chennai, Tamil Nadu",

        image:
            "/images/food/south-indian-breakfast.jpg",

        gallery: [
            "/images/food/south-indian-breakfast-1.jpg",
            "/images/food/south-indian-breakfast-2.jpg",
            "/images/food/south-indian-breakfast-3.jpg",
        ],

        cuisine: "South Indian",

        mealType: "Breakfast",

        price: {
            current: 499,
            original: 599,
            currency: "INR",
        },

        rating: {
            score: 4.6,
            reviews: 87,
        },

        duration: "1 Hour",

        guests: {
            min: 1,
            max: 6,
        },

        dietaryOptions: [
            "Vegetarian",
            "Vegan Options",
        ],

        includedMeals: [
            "Dosa",
            "Idli",
            "Vada",
            "Filter Coffee",
        ],

        highlights: [
            "Traditional South Indian breakfast",
            "Freshly prepared dishes",
            "Authentic filter coffee",
        ],

        description:
            "Start your day with a traditional South Indian breakfast featuring freshly prepared local favorites.",

        featured: false,

        freeCancellation: true,

        instantConfirmation: true,
    },

    {
        id: "x7kq3m",

        slug: "goan-seafood-dining-experience",

        name: "Authentic Goan Seafood Experience",

        destination: "Goa",

        image:
            "/images/food/goan-seafood.jpg",

        gallery: [
            "/images/food/goan-seafood-1.jpg",
            "/images/food/goan-seafood-2.jpg",
            "/images/food/goan-seafood-3.jpg",
        ],

        cuisine: "Goan",

        mealType: "Dinner",

        price: {
            current: 1199,
            original: 1399,
            currency: "INR",
        },

        rating: {
            score: 4.8,
            reviews: 112,
        },

        duration: "2 Hours",

        guests: {
            min: 2,
            max: 8,
        },

        dietaryOptions: [
            "Non-Vegetarian",
            "Vegetarian Options",
        ],

        includedMeals: [
            "Seafood Starter",
            "Main Course",
            "Dessert",
        ],

        highlights: [
            "Fresh Goan seafood",
            "Traditional coastal recipes",
            "Local dining experience",
        ],

        description:
            "Taste authentic Goan coastal cuisine with fresh seafood and traditional local recipes.",

        featured: true,

        freeCancellation: true,

        instantConfirmation: true,
    },

    {
        id: "cdztae",

        slug: "mughlai-dinner-experience-delhi",

        name: "Mughlai Dinner Experience",

        destination: "New Delhi, Delhi",

        image:
            "/images/food/mughlai-dinner.jpg",

        gallery: [
            "/images/food/mughlai-dinner-1.jpg",
            "/images/food/mughlai-dinner-2.jpg",
            "/images/food/mughlai-dinner-3.jpg",
        ],

        cuisine: "Mughlai",

        mealType: "Dinner",

        price: {
            current: 999,
            original: 1199,
            currency: "INR",
        },

        rating: {
            score: 4.7,
            reviews: 104,
        },

        duration: "2 Hours",

        guests: {
            min: 1,
            max: 8,
        },

        dietaryOptions: [
            "Non-Vegetarian",
            "Vegetarian Options",
        ],

        includedMeals: [
            "Starter",
            "Main Course",
            "Dessert",
        ],

        highlights: [
            "Authentic Mughlai cuisine",
            "Traditional cooking techniques",
            "Rich Indian flavors",
        ],

        description:
            "Enjoy a flavorful Mughlai dining experience featuring traditional recipes and aromatic spices.",

        featured: false,

        freeCancellation: true,

        instantConfirmation: true,
    },

    {
        id: "8s0jaw",

        slug: "sikkimese-local-food-experience-gangtok",

        name: "Authentic Sikkimese Local Food Experience",

        destination: "Gangtok, Sikkim",

        image:
            "/images/food/sikkimese-food.jpg",

        gallery: [
            "/images/food/sikkimese-food-1.jpg",
            "/images/food/sikkimese-food-2.jpg",
            "/images/food/sikkimese-food-3.jpg",
        ],

        cuisine: "Sikkimese",

        mealType: "Lunch",

        price: {
            current: 699,
            original: 799,
            currency: "INR",
        },

        rating: {
            score: 4.7,
            reviews: 76,
        },

        duration: "1.5 Hours",

        guests: {
            min: 1,
            max: 6,
        },

        dietaryOptions: [
            "Vegetarian",
            "Non-Vegetarian",
        ],

        includedMeals: [
            "Local Starter",
            "Main Course",
            "Beverage",
        ],

        highlights: [
            "Authentic Sikkimese dishes",
            "Local ingredients",
            "Traditional recipes",
        ],

        description:
            "Discover authentic Sikkimese flavors through a local dining experience in Gangtok.",

        featured: false,

        freeCancellation: true,

        instantConfirmation: true,
    },

    {
        id: "819cap",

        slug: "kerala-traditional-meal-experience-kochi",

        name: "Traditional Kerala Sadya Experience",

        destination: "Kochi, Kerala",

        image:
            "/images/food/kerala-sadya.jpg",

        gallery: [
            "/images/food/kerala-sadya-1.jpg",
            "/images/food/kerala-sadya-2.jpg",
            "/images/food/kerala-sadya-3.jpg",
        ],

        cuisine: "Kerala",

        mealType: "Lunch",

        price: {
            current: 799,
            original: 949,
            currency: "INR",
        },

        rating: {
            score: 4.8,
            reviews: 91,
        },

        duration: "1.5 Hours",

        guests: {
            min: 1,
            max: 8,
        },

        dietaryOptions: [
            "Vegetarian",
            "Vegan Options",
        ],

        includedMeals: [
            "Kerala Sadya",
            "Dessert",
            "Beverage",
        ],

        highlights: [
            "Traditional Kerala Sadya",
            "Authentic regional cuisine",
            "Banana leaf dining",
        ],

        description:
            "Experience a traditional Kerala Sadya served with authentic regional dishes and local flavors.",

        featured: true,

        freeCancellation: true,

        instantConfirmation: true,
    },
];


/* ==========================================================
   Named Exports
========================================================== */

/*
 * Featured food packages
 *
 * Keeping this logic here avoids repeating:
 *
 * foodPackages.filter(
 *   (food) => food.featured
 * )
 *
 * in multiple components.
 */

export const featuredFoodPackages =
    foodPackages.filter(
        (food) => food.featured,
    );


/*
 * Available cuisines
 *
 * Useful for:
 *
 * • FoodSearch
 * • FoodFilters
 * • Future admin functionality
 */

export const foodCuisines = [
    ...new Set(
        foodPackages.map(
            (food) => food.cuisine,
        ),
    ),
];


/*
 * Available meal types
 */

export const foodMealTypes = [
    ...new Set(
        foodPackages.map(
            (food) => food.mealType,
        ),
    ),
];


/*
 * Available dietary options
 */

export const foodDietaryOptions = [
    ...new Set(
        foodPackages.flatMap(
            (food) =>
                food.dietaryOptions ?? [],
        ),
    ),
];


/* ==========================================================
   Default Export
========================================================== */

export default foodPackages;