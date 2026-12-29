import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { Reveal } from "@/components/Reveal";
import { decisions, roles } from "@/content/site";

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
  return (
    <>
      <Hero
        rest={
          <section className="mt-14 border-t border-rule pt-10 lg:mt-12" aria-labelledby="decisions">
            <h2 id="decisions" className="h2">Decisions I own</h2>
            <div className="mt-8 border-b border-rule">
              {decisions.map(d => (
                <div key={d.title} className="border-t border-rule py-6">
                  <h3 className="font-mono text-[16px] leading-normal">{d.title}</h3>
                  <p className="meta mt-1">{d.where}</p>
                  <dl className="mt-3 grid gap-y-2">
                    {[
                      ["Chose", d.chose],
                      ["Rejected", d.rejected],
                      ["Why", d.why],
                    ].map(([k, v]) => (
                      <div key={k} className="grid gap-x-10 sm:grid-cols-[120px_minmax(0,31em)]">
                        <dt className="font-mono text-[14px] leading-[1.9] text-muted">{k}</dt>
                        <dd>{v}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>
          </section>
        }
      >
        <h1 className="h1">Experience</h1>
      </Hero>
      {roles.map(r => (
        <Reveal key={r.company} className="section">
          <Role role={r} />
        </Reveal>
      ))}
    </>
  );
}
