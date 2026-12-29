import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { Reveal } from "@/components/Reveal";
import { roles } from "@/content/site";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Co-leads a team of ten at BuilderMonkey. Before that, the only web engineer at Doodhvale Farms and a machine learning intern at Technex, IIT (BHU).",
  alternates: { canonical: "/experience" },
};

function Role({ role: r }: { role: (typeof roles)[number] }) {
  return (
    <>
      <h2 className="h2">{r.company}</h2>
      <p className="mt-2">{r.title}</p>
      <p className="meta mt-1">{[r.dates, r.place].filter(Boolean).join(", ")}</p>
      <p className="mt-6">{r.summary}</p>
      <dl className="mt-6 grid gap-x-10 border-b border-rule font-mono text-[14px] sm:grid-cols-2">
        {r.metrics.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-4 border-t border-rule py-2.5">
            <dt className="text-muted">{k}</dt>
            <dd className="text-right">{v}</dd>
          </div>
        ))}
      </dl>
      {r.points.length > 0 && (
        <ul className="mt-6 max-w-[31em] list-disc space-y-3 pl-5 marker:text-muted">
          {r.points.map(p => <li key={p}>{p}</li>)}
        </ul>
      )}
    </>
  );
}

export default function Experience() {
  const [current, ...earlier] = roles;
  return (
    <>
      <Hero
        rest={
          <div className="mt-14 border-t border-rule pt-10 lg:mt-12">
            <Role role={current} />
          </div>
        }
      >
        <h1 className="h1">Experience</h1>
      </Hero>
      {earlier.map(r => (
        <Reveal key={r.company} className="section">
          <Role role={r} />
        </Reveal>
      ))}
    </>
  );
}
