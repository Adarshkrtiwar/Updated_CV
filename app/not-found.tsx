import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/Hero";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page doesn’t exist. It may be from an older version of the site.",
};

export default function NotFound() {
  return (
    <Hero>
      <h1 className="h1">There’s no page here</h1>
      <p className="mt-6">The address may be from an older version of this site.</p>
      <p className="mt-2">
        <Link className="link tap" href="/">See my work</Link>
      </p>
    </Hero>
  );
}
