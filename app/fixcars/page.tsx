import type { Metadata } from "next";
import { Diagram } from "@/components/Diagram";
import { Hero } from "@/components/Hero";
import { Reveal } from "@/components/Reveal";
import { context, failures, measured, ready, trace } from "@/content/fixcars";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "FixCars.ai case study",
  description: "How the FixCars.ai diagnostic agent is built: LangGraph, six GPT-4o tools, retrieval, vision and voice.",
  alternates: { canonical: "/fixcars" },
};

const ROW = "grid gap-x-10 gap-y-1 border-t border-rule py-3.5 sm:grid-cols-[120px_minmax(0,1fr)]";

export default function FixCars() {
  return (
    <article>
      <Hero>
        <h1 className="h1">FixCars.ai</h1>
        <p className="mt-6">
          When a car shakes or a warning light comes on, most drivers can’t tell a cheap part from a reason to stop
          driving. FixCars.ai takes the symptom in their own words and tells them the likely causes in order, what to
          check first and what the repair may cost.
        </p>
        <p className="mt-4">
          <a className="link tap" href={site.fixcars}>Try it at fixcars.ai</a>
        </p>
      </Hero>

      <section className="section" aria-labelledby="architecture">
        <h2 id="architecture" className="h2">Architecture</h2>
        <div className="mt-8"><Diagram /></div>
        <div className="mt-8 space-y-4">
          <p>
            Text, photos and speech all enter through one NestJS orchestrator. It holds the session and streams the
            answer back. LangGraph runs the multi-step reasoning behind it.
          </p>
          <p>
            The agent has six tools, each with one job. GPT-4o picks one through function calling, reads the result and
            decides what it still needs.
          </p>
          <p>
            Retrieval is a separate path, drawn dashed. It searches repair guidance and hands passages back to the
            agent to cite.
          </p>
        </div>
      </section>

      {ready(trace) && (
        <Reveal className="section">
          <h2 className="h2">One diagnosis, end to end</h2>
          <dl className="mt-8 border-b border-rule">
            {trace.map(t => (
              <div key={t.step} className={ROW}>
                <dt className="font-mono text-[14px] leading-[1.7] text-muted">{t.step}</dt>
                <dd className="grid gap-x-10 gap-y-1 lg:grid-cols-2">
                  <div className="font-mono text-[14px] leading-[1.7]">
                    {t.value.map(v => <div key={v}>{v}</div>)}
                  </div>
                  <div className="text-[16px]">{t.note}</div>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      )}

      {failures.some(ready) && (
        <Reveal className="section">
          <h2 className="h2">What broke</h2>
          <div className="mt-8 border-b border-rule">
            {failures.filter(ready).map((f, i) => (
              <dl key={i} className="grid gap-y-3 border-t border-rule py-7">
                {[
                  ["Failure", f.failure],
                  ["Why", f.why],
                  ["Fix", f.fix],
                ].map(([k, v]) => (
                  <div key={k} className="grid gap-x-10 sm:grid-cols-[120px_minmax(0,31em)]">
                    <dt className="font-mono text-[14px] leading-[1.9] text-muted">{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            ))}
          </div>
        </Reveal>
      )}

      <Reveal className="section">
        <h2 className="h2">Outcomes</h2>
        <dl className="mt-8 border-b border-rule font-mono text-[14px]">
          {measured.filter(ready).map(([value, label]) => (
            <div key={label} className={`${ROW} items-baseline`}>
              <dt className="order-2">{label}</dt>
              <dd className="text-[20px] leading-snug tracking-tight">{value}</dd>
            </div>
          ))}
          {context.map(([k, v]) => (
            <div key={k} className={`${ROW} text-muted`}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </article>
  );
}
