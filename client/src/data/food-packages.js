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

import authenticBengali from "@/assets/images/food/authentic-bengali-food.jpg"  
import northIndianThali from "@/assets/images/food/north-indian-thali.jpg"  
import rajasthaniDining from "@/assets/images/food/rajasthani-dining.jpg"  
import southIndianBreakfast from "@/assets/images/food/south-indian-breakfast.jpg"
import goanSeafood from "@/assets/images/food/goan-seafood.jpg"
import mughlaiDinner from "@/assets/images/food/mughlai-dinner.jpg"
import sikkimeseFood from "@/assets/images/food/sikkimese-food.jpg"
import keralaSadya from "@/assets/images/food/kerala-sadya.jpg"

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
            authenticBengali,

        gallery: [
            authenticBengali,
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
            northIndianThali,

        gallery: [
            northIndianThali,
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
            rajasthaniDining,

        gallery: [
            rajasthaniDining,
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
            southIndianBreakfast,

        gallery: [
            southIndianBreakfast,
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
            goanSeafood,

        gallery: [
            goanSeafood,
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
            mughlaiDinner,

        gallery: [
            mughlaiDinner,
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
            sikkimeseFood,

        gallery: [
            sikkimeseFood,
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
            keralaSadya,

        gallery: [
            keralaSadya,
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