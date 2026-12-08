import type { MetadataRoute } from "next";
import { journal, services, site } from "@/data/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/work", "/journal", "/resources", "/contact"].map((p) => ({ url: `${site.url}${p}` }));
  const work = services.items.map((s) => ({ url: `${site.url}/work/${s.slug}` }));
  const posts = journal.posts.map((p) => ({ url: `${site.url}/journal/${p.slug}`, lastModified: p.date }));
  return [...pages, ...work, ...posts];
}
