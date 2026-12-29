import type { Metadata } from "next";
import { Diagram } from "@/components/Diagram";
import { Reveal } from "@/components/Reveal";
import { failures, outcomes, publishRun, run } from "@/content/fixcars";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "FixCars.ai case study",
  description: "How the FixCars.ai diagnostic agent is built: LangGraph, six GPT-4o tools, retrieval, vision and voice.",
  alternates: { canonical: "/fixcars" },
};

export default function FixCars() {
  return (
    <article>
      <h1 className="h1">FixCars.ai</h1>
      <p className="mt-6">
        When a car shakes or a warning light comes on, most drivers can’t tell a cheap part from a reason to stop
        driving. FixCars.ai takes the symptom in their own words and tells them the likely causes in order, what to
        check first and what the repair may cost.
      </p>
      <p className="mt-4">
        <a className="link" href={site.fixcars}>Try it at fixcars.ai</a>
      </p>

      <section className="section" aria-labelledby="architecture">
        <h2 id="architecture" className="h2">Architecture</h2>
        <div className="mt-8"><Diagram /></div>
        <div className="mt-8 space-y-4">
          <p>
            Text, photos and speech all enter through one NestJS orchestrator. It holds the session and streams the answer
            back. LangGraph runs the multi-step reasoning behind it.
          </p>
          <p>
            The agent has six tools, each with one job. GPT-4o picks one through function calling, reads
            the result and decides what it still needs.
          </p>
          <p>
            Retrieval is a separate path, drawn dashed. It searches repair guidance and hands passages back to the
            agent to cite.
          </p>
        </div>
      </section>

      {publishRun && (
      <Reveal className="section">
        <h2 className="h2">One run, start to finish</h2>
        <p className="mt-4">
          A guest run on the live site, {run.date}. The values are what the API returned.
        </p>

        <h3 className="h3 mt-10">Input</h3>
        <blockquote className="mt-3 max-w-[31em] border-l border-ink pl-5 font-mono text-[14px] leading-relaxed">
          {run.input}
        </blockquote>

        <h3 className="h3 mt-10">Stages, in order</h3>
        <ol className="mt-3 flex flex-wrap gap-x-8 gap-y-1 font-mono text-[14px]">
          {run.stages.map((s, i) => (
            <li key={s}><span className="text-muted">{i + 1}</span> {s}</li>
          ))}
        </ol>

        <h3 className="h3 mt-10">Ranked causes</h3>
        <table className="mt-3 w-full border-b border-rule text-left text-[15px]">
          <thead className="meta">
            <tr>
              <th scope="col" className="py-2 font-normal">cause</th>
              <th scope="col" className="hidden py-2 font-normal sm:table-cell">system</th>
              <th scope="col" className="py-2 text-right font-normal">confidence</th>
            </tr>
          </thead>
          <tbody>
            {run.causes.map(c => (
              <tr key={c.cause} className="border-t border-rule">
                <td className="py-3 pr-4">{c.cause}</td>
                <td className="hidden py-3 pr-4 text-muted sm:table-cell">{c.system}</td>
                <td className="py-3 text-right font-mono">{c.confidence}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <h3 className="h3 mt-10">Recorded with the answer</h3>
        <dl className="mt-3 grid gap-x-10 font-mono text-[14px] sm:grid-cols-2">
          {run.record.map(([k, v]) => (
            <div key={k} className="flex justify-between gap-4 border-t border-rule py-2.5">
              <dt className="text-muted">{k}</dt>
              <dd className="text-right">{v}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-8 space-y-4">
          <p>
            Retrieval returned nothing for this car, and the run was recorded as heuristic. The driver still gets a
            ranking, but every cause carries the caveat “Confidence limited by lack of Honda Civic-specific evidence”,
            and the cost is marked as a model estimate, not a parts quote.
          </p>
          <p>
            The confidence values score each cause on its own. They are not probabilities and don’t add up to one.
          </p>
        </div>
      </Reveal>
      )}

      {failures.length > 0 && (
        <Reveal className="section">
          <h2 className="h2">What broke and what I changed</h2>
          <ol className="mt-8 border-b border-rule">
            {failures.map(f => (
              <li key={f.broke} className="border-t border-rule py-7">
                <h3 className="h3">{f.broke}</h3>
                <p className="mt-2">{f.cause}</p>
                <p className="mt-2">{f.change}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      )}

      <Reveal className="section">
        <h2 className="h2">Outcomes</h2>
        <dl className="mt-8 border-b border-rule font-mono text-[14px]">
          {outcomes.map(([k, v]) => (
            <div key={k} className="grid gap-x-6 border-t border-rule py-3 sm:grid-cols-[160px_1fr]">
              <dt className="text-muted">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </article>
  );
}
