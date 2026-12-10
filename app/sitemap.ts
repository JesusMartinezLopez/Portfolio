import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { canonical } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...projects.map(({ slug }) => `/proyectos/${slug}/`)]
    .map(canonical)
    .flatMap((url) => url ? [{ url }] : []);
}
