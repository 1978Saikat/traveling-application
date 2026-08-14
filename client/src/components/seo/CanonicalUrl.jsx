import { useEffect } from "react";
import { siteSEO } from "@/data/seo";

/* ==========================================================
   CanonicalUrl
========================================================== */

export default function CanonicalUrl({ url = "" }) {
  useEffect(() => {
    const canonicalUrl = url.startsWith("http")
      ? url
      : `${siteSEO.siteUrl}/${url.replace(/^\/+/, "")}`;

    let canonical = document.querySelector('link[rel="canonical"]');

    if (!canonical) {
      canonical = document.createElement("link");

      canonical.setAttribute("rel", "canonical");

      document.head.appendChild(canonical);
    }

    canonical.setAttribute("href", canonicalUrl);

    return () => {
      /*
       * Do not remove the canonical element here.
       *
       * The next route can reuse/update it.
       */
    };
  }, [url]);

  return null;
}
