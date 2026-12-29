export const experiencePageData = {
  intro:
    "3.5+ years shipping production software, most recently as a client-facing AI engineer. Every role below involved owning outcomes end to end, not just writing tickets.",
  roles: [
    {
      id: "buildermonkey",
      company: "BuilderMonkey Pvt. Ltd.",
      title: "Software Developer II (Full-Stack AI Engineer)",
      location: "Ghaziabad",
      period: "Nov 2025 – Present",
      context: "Co-lead of a 10-member engineering team delivering multiple client platforms in parallel",
      highlights: [
        "Architected and shipped **FixCars.ai** end to end: a live AI car-diagnostics product that turns driver-described symptoms and dashboard photos into ranked fault probabilities, repair steps and cost estimates.",
        "Built a **LangGraph-orchestrated agent with 6 GPT-4o function-calling tools** (OBD-II parser, symptom classifier, NHTSA vehicle DB lookup, solution generator, parts pricer, mechanic finder) behind a NestJS orchestrator, with **RAG** grounding answers in cited repair guidance, plus **vision** dashboard-photo diagnostics and a **voice AI mechanic**.",
        "**Evaluated agent outputs against real diagnosis cases**, reviewed failures by type, and refined prompts and tool behaviour to improve answer quality before release.",
        "Delivered **4 client production platforms** end to end (Cony Car Rental, Rental Confirmation, Proficient PR, service.buildermonkey.com), owning requirements with client stakeholders, architecture, build, deployment and migration.",
        "Architected **400+ production APIs** (NestJS, PostgreSQL, Redis) serving **10,000+ active users**. Cut **p95 latency from 320 ms to 180 ms** with multi-layer caching (Redis, query tuning, CloudFront) and handled **2,000+ concurrent users at <1% error rate**.",
        "Designed an **event-driven booking architecture on Redis pub/sub** that decoupled 3 services (customer, admin, notifications), with real-time status updates, HDFC payments and RBAC across 15+ permission levels.",
        "Own AWS infrastructure (EC2, S3, RDS, CloudFront) for **7 live production domains at 99.9% uptime** with zero-downtime releases. Built stateless services with Redis-backed sessions so they scale horizontally behind Nginx.",
        "Cut **release time from 2 hours to 15 minutes** with automated deployment pipelines, and improved **LCP by ~40% (3.8 s → 2.2 s)** with Next.js ISR/SSR and CloudFront. Containerised services with Docker and wrote Kubernetes manifests with HPA for staging auto-scaling.",
        "Run sprint planning, architecture reviews and code reviews, and keep delivery on time across simultaneous client engagements."
      ],
      tech: ["LangGraph", "GPT-4o", "RAG", "NestJS", "Next.js", "PostgreSQL", "Redis", "AWS", "Docker", "Kubernetes"]
    },
    {
      id: "doodhvale",
      company: "Doodhvale Farms Pvt. Ltd.",
      title: "Associate Software Developer",
      location: "New Delhi",
      period: "Aug 2023 – Nov 2025",
      context: "Promoted from Software Development Intern (Mar 2023 – Aug 2023) · Sole engineer for all web products",
      highlights: [
        "Owned the company's **entire web stack as the sole engineer for 2+ years**, building and running every product from scratch through production.",
        "Delivered **15+ full-stack applications** (customer portals, admin dashboards, product catalogues) with Next.js, React and Tailwind CSS, plus a reusable component library.",
        "Designed and integrated **100+ REST APIs** with JWT auth, SSR session handling, cron-based invoice generation and **HDFC payment checkout** flows.",
        "Ran the full deployment pipeline independently (Vercel, Linux/Nginx, AWS S3, DNS, SSL) and hardened production with **Nginx rate-limiting and WAF-style rules** against malicious traffic."
      ],
      tech: ["Next.js", "React", "Node.js", "REST", "JWT", "Nginx", "AWS S3", "Vercel"]
    },
    {
      id: "technex",
      company: "Technex, IIT (BHU)",
      title: "Machine Learning Intern",
      location: "Varanasi",
      period: "Jun 2022 – Jul 2022",
      context: "",
      highlights: [
        "Built a real-estate price prediction model in Python (regression with GridSearchCV tuning) that reached **81.8% accuracy**."
      ],
      tech: ["Python", "Regression", "GridSearchCV"]
    }
  ],
  open_source: [
    "**nestjs/swagger**: merged PR fixing TypeScript type inference for nested DTO decorators (v7.x).",
    "**typeorm/typeorm**: merged contributions to the PostgreSQL connection-pooling docs and query-cache configuration.",
    "**450+ DSA problems** solved · **HackerRank 5-star** in C++ and C."
  ],
  education: {
    degree: "B.Tech, Computer Science & Engineering",
    school: "Assam University, Silchar",
    period: "2019 – 2023",
    score: "CGPA 7.53/10"
  }
};
