import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { areas } from "@/content/areas";
import { siteUrl } from "@/lib/env";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();
  return ["", "/nosotros", ...areas.map((area) => `/servicios/${area.slug}`)].map((path) => ({ url: siteUrl + path }));
}
