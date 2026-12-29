import { ogImage, ogSize } from "@/lib/og";

export const alt = "Adarsh Kr Tiwari, full-stack AI engineer";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage("I turn messy customer problems into AI products that run in production.", "Full-stack AI engineer");
}
