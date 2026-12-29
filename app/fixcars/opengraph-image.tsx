import { ogImage, ogSize } from "@/lib/og";

export const alt = "FixCars.ai case study by Adarsh Kr Tiwari";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage("How FixCars.ai works", "Case study: LangGraph, six GPT-4o tools, retrieval, vision and voice");
}
