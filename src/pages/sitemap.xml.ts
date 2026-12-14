// Plan du site pour les moteurs de recherche, généré à partir des routes (toutes langues).
import type { APIRoute } from "astro";
import { langs, langMeta, pageKeys, routes } from "../i18n";

export const GET: APIRoute = ({ site }) => {
  const url = (p: string) => new URL(p, site).href;
  const items = langs.flatMap((lang) =>
    pageKeys.map((page) => {
      const alts = langs
        .map((l) => `<xhtml:link rel="alternate" hreflang="${langMeta[l].html}" href="${url(routes[l][page])}"/>`)
        .join("");
      return `<url><loc>${url(routes[lang][page])}</loc>${alts}</url>`;
    }),
  );
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${items.join("")}</urlset>`;
  return new Response(xml, { headers: { "Content-Type": "application/xml" } });
};
