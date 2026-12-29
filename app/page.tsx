import type { Metadata } from "next";
import Link from "next/link";
import { Diagram } from "@/components/Diagram";
import { Reveal } from "@/components/Reveal";
import { metrics, projects } from "@/content/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <h1 className="h1">I turn messy customer problems into AI products that run in production.</h1>
      <p className="mt-6">
        I built FixCars.ai, an agent that diagnoses car faults from a driver’s description, a dashboard photo or
        speech. At BuilderMonkey I co-lead a team of ten and work directly with the clients we build for.
      </p>

      <dl className="mt-9 grid border-y border-rule font-mono sm:grid-cols-3 sm:divide-x sm:divide-rule">
        {metrics.map(m => (
          <div key={m.label} className="flex flex-col-reverse justify-end border-rule py-3.5 not-first:border-t sm:not-first:border-t-0 sm:not-first:pl-5">
            <dt className="text-[13px] text-muted">{m.label}</dt>
            <dd className="text-[20px] leading-snug tracking-tight">{m.value}</dd>
          </div>
        ))}
      </dl>

      <section aria-labelledby="fixcars" className="mt-12">
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1">
          <h2 id="fixcars" className="h2">How FixCars.ai works</h2>
          <Link href="/fixcars" className="text-accent underline decoration-1 underline-offset-4">
            Read the case study
          </Link>
        </div>
        <Diagram />
      </section>

      <Reveal className="section">
        <h2 className="h2">Other work</h2>
        <ul className="mt-8 border-b border-rule">
          {projects.map(p => (
            <li key={p.title} className="border-t border-rule py-7">
              <h3 className="h3">{p.title}</h3>
              <p className="mt-2">{p.line}</p>
              <p className="meta mt-3">{p.stack}</p>
              <p className="mt-2 flex flex-wrap gap-x-6 text-[15px]">
                {p.links.map(([label, href]) => (
                  <a key={href} className="link py-0.5" href={href}>{label}</a>
                ))}
              </p>
            </li>
          ))}
        </ul>
      </Reveal>
    </>
  );
}
