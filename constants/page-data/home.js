import links from "./links";

export const homePageData = {
  photo: {
    url: "/images/og-image.jpeg",
    alt: "Adarsh Kr Tiwari"
  },
  role: "Full-Stack AI Engineer · Forward Deployed Engineer",
  tagline: "I turn messy customer problems into AI products that run in production.",
  intro:
    "3.5+ years owning production systems end to end: client discovery, architecture, build, deployment and on-call reliability. I shipped FixCars.ai, a live multi-agent LLM product, and co-lead a 10-engineer team delivering client platforms used by 10,000+ people.",
  status: [
    "Shipped FixCars.ai: LangGraph multi-agent system with GPT-4o tools, RAG, vision and voice.",
    "Delivered 4 client production platforms end to end, working directly with founders and stakeholders.",
    "Own AWS infrastructure for 7 live domains at 99.9% uptime with zero-downtime releases."
  ],
  metrics: [
    { value: "3.5+", label: "years in production" },
    { value: "10K+", label: "active users served" },
    { value: "400+", label: "production APIs" },
    { value: "99.9%", label: "uptime, 7 domains" }
  ],
  fde_fit: [
    {
      icon: "🤝",
      title: "Customer-facing by default",
      desc: "I gather requirements with founders and client stakeholders, scope ambiguous problems and present solutions. 4 client platforms delivered from first call to production."
    },
    {
      icon: "🧠",
      title: "AI that ships, not demos",
      desc: "A LangGraph agent with 6 GPT-4o tools, RAG over cited repair guides, vision and voice, evaluated against real diagnosis cases before release. Live at fixcars.ai."
    },
    {
      icon: "🚀",
      title: "End-to-end ownership",
      desc: "Backend, frontend, data, cloud and CI/CD. I was the sole engineer at Doodhvale Farms for 2+ years, and today I own AWS for 7 production domains."
    },
    {
      icon: "📈",
      title: "Measurable outcomes",
      desc: "p95 latency 320 → 180 ms, release time 2 h → 15 min, LCP 3.8 → 2.2 s, 2,000+ concurrent users at under 1% errors."
    }
  ],
  socials: [
    { id: 1, name: "linkedin", link: links.linkedin },
    { id: 2, name: "github", link: links.github },
    { id: 3, name: "email", link: `mailto:${links.email}` }
  ],
  resumelink: links.resume,
  fixcars: links.fixcars
};
