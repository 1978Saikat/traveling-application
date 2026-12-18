/* ==========================================================
   propertyHelpers.js

   Purpose:
   Normalize hotel and homestay data for Search Results.
========================================================== */

export function normalizeProperty(property, collection) {
    const propertyType = String(property.type || "").toLowerCase();

    // A homestay can exist in hotels.js as well.
    const isHomestay =
        collection === "homestay" || propertyType.includes("homestay");

    const guestCapacity =
        Number(property.property?.guests) ||
        Number(property.capacity?.guests) ||
        0;

    const roomsLeft =
        property.availability?.roomsLeft ??
        null;

    return {
        ...property,

        propertyCollection: isHomestay ? "homestay" : "hotel",

        guestCapacity,

        roomsLeft,

        price: Number(property.pricing?.current) || 0,

        originalPrice: Number(property.pricing?.original) || 0,

        ratingScore: Number(property.rating?.score) || 0,

        starRating: Number(property.rating?.stars) || 0,

        reviewCount: Number(property.rating?.reviews) || 0,

        amenities: Array.isArray(property.amenities)
            ? property.amenities
            : [],

        policies: property.policies || {},
    };
}

export function normalizeText(value = "") {
    return String(value).trim().toLowerCase();
}

export function matchesDestination(property, destination) {
    if (!destination.trim()) return true;

    const searchText = normalizeText(destination);

    const searchableFields = [
        property.name,
        property.location?.city,
        property.location?.state,
        property.location?.country,
    ];

    return searchableFields.some((field) =>
        normalizeText(field).includes(searchText)
    );
}