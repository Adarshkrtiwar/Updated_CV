import { ogImage, ogSize } from "@/lib/og";

export const alt = "Experience, Adarsh Kr Tiwari";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage("Experience", "BuilderMonkey, Doodhvale Farms, Technex IIT (BHU)");
}
