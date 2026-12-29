import type { Metadata } from "next";
import Link from "next/link";
import { Diagram } from "@/components/Diagram";
import { Hero } from "@/components/Hero";
import { Reveal } from "@/components/Reveal";
import { clientWork, metrics, projects } from "@/content/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <Hero>
        <h1 className="h1">I turn messy customer problems into AI products that run in production.</h1>
        <p className="mt-6">
          I built FixCars.ai, an agent that diagnoses car faults from a driver’s description, a dashboard photo or
          speech. At BuilderMonkey I <span className="whitespace-nowrap">co-lead</span> a team of ten and work directly with the clients we build for.
        </p>

        <dl className="mt-9 grid border-y border-rule font-mono sm:grid-cols-3 sm:divide-x sm:divide-rule">
          {metrics.map(m => (
            <div key={m.label} className="flex flex-col-reverse justify-end border-rule py-3.5 not-first:border-t sm:not-first:border-t-0 sm:not-first:pl-5">
              <dt className="text-[13px] text-muted">{m.label}</dt>
              <dd className="text-[20px] leading-snug tracking-tight">{m.value}</dd>
            </div>
          ))}
        </dl>
      </Hero>

      <section aria-labelledby="fixcars" className="mt-16 lg:mt-12">
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1">
          <h2 id="fixcars" className="h2">How FixCars.ai works</h2>
          <Link href="/fixcars" className="tap text-accent underline decoration-1 underline-offset-4">
            Read the case study
          </Link>
        </div>
        <Diagram />
      </section>

      <Reveal className="section">
        <h2 className="h2">How I work with clients</h2>
        <dl className="mt-8 border-b border-rule">
          {clientWork.map(([k, v]) => (
            <div key={k} className="grid gap-x-10 gap-y-1 border-t border-rule py-4 sm:grid-cols-[120px_minmax(0,31em)]">
              <dt className="font-mono text-[14px] leading-[1.9] text-muted">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </Reveal>

      <Reveal className="section">
        <h2 className="h2">Other work</h2>
        <ul className="mt-8 border-b border-rule">
          {projects.map(p => (
            <li key={p.title} className="gap-x-10 border-t border-rule py-7 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
              <h3 className="h3">{p.title}</h3>
              <div>
                <p className="mt-2 lg:mt-0.5">{p.line}</p>
                <p className="meta mt-3">{p.stack}</p>
                <p className="mt-1 flex flex-wrap gap-x-6 text-[15px] lg:mt-2">
                  {p.links.map(([label, href]) => (
                    <a key={href} className="link tap lg:py-0.5" href={href}>{label}</a>
                  ))}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Reveal>
    </>
  );
}
