import type { MetadataRoute } from "next";
import { ARTICLES } from "@/lib/articles";
import { CALCS, SITE } from "@/lib/site";
export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string, d?: string) => ({ url: SITE.url + p, lastModified: d ? new Date(d) : new Date() });
  return [u("/"), u("/blog"), ...CALCS.map((c) => u(`/calculadoras/${c.slug}`)), ...ARTICLES.map((a) => u(`/blog/${a.slug}`, a.date)), ...["privacidad", "cookies", "aviso-legal", "contacto"].map((p) => u(`/${p}`))];
}
