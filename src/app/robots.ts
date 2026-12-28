import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { isPreview, siteUrl } from "@/lib/env";

export default async function robots(): Promise<MetadataRoute.Robots> {
  await connection();
  // En vista previa se permite rastrear para que los buscadores lean el "noindex".
  if (isPreview) return { rules: { userAgent: "*", allow: "/" } };
  return { rules: { userAgent: "*", allow: "/", disallow: ["/studio", "/api"] }, sitemap: `${siteUrl}/sitemap.xml` };
}
