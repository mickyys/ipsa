import type { MetadataRoute } from "next";
import { SITE, pages, posts } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const fixed = ["", "/novedades", "/galeria-imagen", "/galeria-video", "/contacto"].map((p) => ({ url: SITE.url + p }));
  return [
    ...fixed,
    ...pages.map((p) => ({ url: `${SITE.url}/${p.section}/${p.slug}` })),
    ...posts.map((p) => ({ url: `${SITE.url}/novedades/${p.slug}`, lastModified: p.date ?? undefined })),
  ];
}
