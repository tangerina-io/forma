import type { APIRoute } from "astro";
import { sitePages } from "../site/navigation.ts";

// The sidebar lists every page meant for search, so the sitemap is drawn from it: the frames and the 404 page stay out.
export const GET: APIRoute = ({ site }) => {
  const entries = site
    ? sitePages().map(
        (page) => `  <url><loc>${new URL(page.href, site).href}</loc></url>`,
      )
    : [];

  return new Response(
    [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      ...entries,
      "</urlset>",
      "",
    ].join("\n"),
    { headers: { "Content-Type": "application/xml; charset=utf-8" } },
  );
};
