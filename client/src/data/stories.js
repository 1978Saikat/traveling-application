import story1 from "@/assets/images/stories/dooars-1.jpg";
import story2 from "@/assets/images/stories/dooars-2.jpg";

import avatar1 from "@/assets/images/testimonials/avatar-01.png";
import avatar2 from "@/assets/images/testimonials/avatar-02.png";

export const stories = [
    {
        id: 1,
        title: "Backpacking Through the Himalayas",

        destination: "Darjeeling, India",

        coverImage: story1,

        shortDescription:
            "A breathtaking 10-day journey through the Himalayas with unforgettable sunrise views and local culture.",

        story:
            "A breathtaking 10-day journey through the Himalayas with unforgettable sunrise views, mountain villages, tea gardens, and authentic local culture. This will later become the full story shown on the Story Details page.",

        rating: 5,

        tripDuration: "10 Days",

        user: {
            name: "Rahul Sharma",
            country: "India",
            image: avatar1,
        },

        gallery: [story1],
    },

    {
        id: 2,
        title: "Exploring Kerala Backwaters",

        destination: "Kerala, India",

        coverImage: story2,

        shortDescription:
            "A peaceful houseboat experience surrounded by nature and authentic Kerala cuisine.",

        story:
            "Kerala's beautiful backwaters offered an unforgettable experience filled with nature, traditional food, peaceful rivers, and local hospitality. This is placeholder content until we connect the backend.",

        rating: 4.5,

        tripDuration: "5 Days",

        user: {
            name: "Priya Das",
            country: "India",
            image: avatar2,
        },

        gallery: [story2],
    },
];