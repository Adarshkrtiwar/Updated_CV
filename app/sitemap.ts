import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/fixcars", "/experience", "/about"].map(p => ({ url: site.url + p }));
}
