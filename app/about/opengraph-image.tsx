import { ogImage, ogSize } from "@/lib/og";

export const alt = "About Adarsh Kr Tiwari";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage("About", "Tools, open source and education");
}
