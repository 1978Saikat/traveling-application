/* ==========================================================
   CanonicalUrl.jsx

   Purpose:
   --------
   Builds a clean canonical URL for any page.

   Used By:
   --------
   • SEO.jsx
   • Future Dynamic Pages

   Benefits:
   ---------
   • Centralized Canonical Logic
   • Prevents Duplicate Canonical URLs
   • Backend Ready
   • Easy Maintenance

========================================================== */

import { siteSEO } from "@/data/seo";

/* ==========================================================
   Build Canonical URL
========================================================== */

export default function CanonicalUrl(path = "") {
  // Remove duplicate slashes
  const cleanPath = path.replace(/^\/+/, "");

  // Home page
  if (!cleanPath) {
    return siteSEO.siteUrl;
  }

  return `${siteSEO.siteUrl}/${cleanPath}`;
}
