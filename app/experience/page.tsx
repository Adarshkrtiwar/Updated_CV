import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import { roles } from "@/content/site";

export const metadata: Metadata = {
  title: "Experience",
  description: "BuilderMonkey, Doodhvale Farms and Technex, IIT (BHU).",
  alternates: { canonical: "/experience" },
};

export default function Experience() {
  return (
    <>
      <h1 className="h1">Experience</h1>
      {roles.map((r, i) => (
        <Reveal key={r.company} className={i === 0 ? "mt-12 border-t border-rule pt-10" : "section"}>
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
        </Reveal>
      ))}
    </>
  );
}
