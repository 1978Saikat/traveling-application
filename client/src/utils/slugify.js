/* ==========================================================
   slugify.js

   Purpose:
   --------
   Converts text into SEO-friendly URL slugs.

   Used By:
   --------
   • Hotels
   • Homestays
   • Traveler Stories
   • Cab Services
   • Food Packages
   • Blog (Future)
   • Backend API Routes

   Benefits:
   ---------
   • SEO Friendly
   • URL Safe
   • Consistent Slugs
   • Backend Ready

========================================================== */

/* ==========================================================
   Create SEO Slug
========================================================== */

export function slugify(text = "") {
    return text
        .toString()

        // Convert to lowercase
        .toLowerCase()

        // Remove leading & trailing spaces
        .trim()

        // Replace '&' with 'and'
        .replace(/&/g, "and")

        // Remove apostrophes
        .replace(/'/g, "")

        // Remove all non-word characters except spaces & hyphens
        .replace(/[^\w\s-]/g, "")

        // Replace spaces and underscores with hyphens
        .replace(/[\s_]+/g, "-")

        // Replace multiple hyphens with one
        .replace(/--+/g, "-")

        // Remove leading hyphens
        .replace(/^-+/, "")

        // Remove trailing hyphens
        .replace(/-+$/, "");
}

/* ==========================================================
   Build SEO URL
========================================================== */

export function buildSlug(basePath = "", text = "") {
    return `${basePath}/${slugify(text)}`;
}

/* ==========================================================
   Build Hotel URL
========================================================== */

export function hotelSlug(name) {
    return buildSlug("/hotel", name);
}

/* ==========================================================
   Build Homestay URL
========================================================== */

export function homestaySlug(name) {
    return buildSlug("/homestay", name);
}

/* ==========================================================
   Build Story URL
========================================================== */

export function storySlug(title) {
    return buildSlug("/traveler-stories", title);
}

/* ==========================================================
   Decode Slug
========================================================== */

export function unslugify(slug = "") {
    return slug
        .replace(/-/g, " ")
        .replace(/\b\w/g, (char) => char.toUpperCase());
}