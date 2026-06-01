import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";

const BASE_URL = "";

const ROUTES = [
  { path: "/", priority: "1.0", changefreq: "weekly" },
  { path: "/bazensko-pranje-tepiha", priority: "0.9", changefreq: "monthly" },
  { path: "/antivirusno-pranje-tepiha", priority: "0.9", changefreq: "monthly" },
  { path: "/dubinsko-ciscenje", priority: "0.9", changefreq: "monthly" },
  { path: "/opsivanje-i-prekrajanje-tepiha", priority: "0.8", changefreq: "monthly" },
  { path: "/izrada-novih-resa-tepiha", priority: "0.8", changefreq: "monthly" },
  { path: "/kako-radimo", priority: "0.7", changefreq: "monthly" },
  { path: "/o-nama", priority: "0.6", changefreq: "monthly" },
  { path: "/cenovnik", priority: "0.8", changefreq: "monthly" },
  { path: "/kontakt", priority: "0.7", changefreq: "monthly" },
];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const urls = ROUTES.map(
          (r) =>
            `  <url>\n    <loc>${BASE_URL}${r.path}</loc>\n    <changefreq>${r.changefreq}</changefreq>\n    <priority>${r.priority}</priority>\n  </url>`,
        ).join("\n");
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`;
        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
