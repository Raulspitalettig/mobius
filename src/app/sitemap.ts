import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/marca";
import { relogios } from "@/data/relogios";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/relogios", "/marca", "/encomendar", ...relogios.map((r) => `/relogios/${r.slug}`)].map((c) => ({ url: siteUrl + c }));
}
