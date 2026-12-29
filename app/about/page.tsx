import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import { site, skills } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: "Background, tools, open source and contact details.",
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <>
      <h1 className="h1">About</h1>
      <div className="mt-6 space-y-4">
        <p>
          At Doodhvale Farms I was the only web engineer for two years. The portals, the APIs and the servers were all
          mine to build and keep running.
        </p>
        <p>
          At BuilderMonkey I sit between the client and the build. I take the requirements, design the system, ship it
          and run it afterwards.
        </p>
        <p>
          I’m looking for a forward deployed or AI engineering role. Write to me at{" "}
          <a className="link" href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </div>

      <Reveal className="section">
        <h2 className="h2">Tools I use</h2>
        <dl className="mt-8 border-b border-rule">
          {skills.map(([k, v]) => (
            <div key={k} className="grid gap-x-6 border-t border-rule py-4 sm:grid-cols-[150px_1fr]">
              <dt className="meta pt-0.5">{k}</dt>
              <dd className="text-[16px]">{v}</dd>
            </div>
          ))}
        </dl>
      </Reveal>

      <Reveal className="section">
        <h2 className="h2">Open source</h2>
        <ul className="mt-6 max-w-[31em] list-disc space-y-3 pl-5 marker:text-muted">
          <li>nestjs/swagger: fixed TypeScript type inference for nested DTO decorators.</li>
          <li>typeorm/typeorm: documentation for PostgreSQL connection pooling and query-cache configuration.</li>
        </ul>
      </Reveal>

      <Reveal className="section">
        <h2 className="h2">Education</h2>
        <p className="mt-6">B.Tech in Computer Science and Engineering, Assam University, Silchar.</p>
        <p className="meta mt-1">2019 – 2023, CGPA 7.53/10</p>
        <p className="mt-6">450+ algorithm problems solved. Five stars in C and C++ on HackerRank.</p>
      </Reveal>
    </>
  );
}
