import links from "./links";

export const projectPageData = {
  intro:
    "Production systems I've designed and shipped for real users and paying clients, with AI products first. Open any card for the architecture and the outcomes.",
  projects: [
    {
      id: "fixcars",
      featured: true,
      category: "AI Product",
      name: "FixCars.ai",
      period: "BuilderMonkey · 2025 – Present",
      desc: "A live AI car-diagnostics product. Drivers describe symptoms or upload dashboard photos and get ranked fault probabilities, repair steps and cost estimates from a multi-agent LLM system.",
      tech: ["LangGraph", "GPT-4o", "Function calling", "RAG", "Vision", "Voice AI", "NestJS", "Next.js"],
      links: { live: links.fixcars },
      details: {
        problem:
          "Car owners can't judge what's wrong with their vehicle or what a fair repair costs. Generic chatbots hallucinate fixes and can't read OBD codes or dashboard warning lights.",
        solution:
          "A LangGraph-orchestrated agent behind a NestJS orchestrator, calling 6 GPT-4o tools and grounding every answer in cited repair guidance through RAG.",
        features: [
          "6 function-calling tools: OBD-II parser, symptom classifier, NHTSA vehicle DB lookup, solution generator, parts pricer, mechanic finder",
          "RAG over repair guidance, so answers come with citations",
          "Vision diagnostics from dashboard-warning photos",
          "Voice AI mechanic for hands-free conversations",
          "Outputs evaluated against real diagnosis cases; failures analysed by type and prompts/tools refined before release",
          "Owned end to end: architecture, build, deployment and production reliability"
        ]
      }
    },
    {
      id: "ebliss",
      featured: true,
      category: "Multi-tenant SaaS",
      name: "Ebliss Cloud Infrastructure Platform",
      period: "2024 – Present",
      desc: "A multi-tenant SaaS for cloud server management, client onboarding, billing and DevOps monitoring, live on 3 subdomains (control, nexus and logic.eblissinfosys.com).",
      tech: ["NestJS", "Next.js", "PostgreSQL", "Redis", "Docker", "AWS"],
      links: { live: links.ebliss },
      details: {
        problem:
          "The business needed a single platform to onboard clients, manage servers, bill automatically and monitor infrastructure, with strict isolation between tenants.",
        solution:
          "Schema-per-tenant PostgreSQL, namespaced Redis caching and JWT-claim RBAC, with automated billing on cron and HDFC payments.",
        features: [
          "Tenant isolation with a PostgreSQL schema-per-tenant design",
          "Namespaced Redis caching and JWT-claim-based RBAC",
          "Automated cron-based invoicing with HDFC payment integration",
          "Client onboarding, server management and DevOps monitoring dashboards",
          "Containerised with Docker and deployed on AWS"
        ]
      }
    },
    {
      id: "client-platforms",
      featured: true,
      category: "Client Delivery",
      name: "4 Client Production Platforms",
      period: "BuilderMonkey · 2025 – Present",
      desc: "Cony Car Rental, Rental Confirmation, Proficient PR and service.buildermonkey.com, each delivered end to end from client requirements to production and migration.",
      tech: ["NestJS", "Next.js", "PostgreSQL", "Redis pub/sub", "AWS", "HDFC Payments"],
      links: { live: "https://service.buildermonkey.com" },
      details: {
        problem:
          "Several clients needed production booking and service platforms at the same time, each with its own workflows, payments and permissions.",
        solution:
          "I owned requirements with client stakeholders, plus architecture, build, deployment and migration, on a shared NestJS / Next.js / PostgreSQL / Redis / AWS stack.",
        features: [
          "400+ production APIs serving 10,000+ active users",
          "Event-driven booking architecture on Redis pub/sub decoupling the customer, admin and notification services",
          "RBAC across 15+ permission levels and HDFC payment flows",
          "p95 latency cut from 320 ms to 180 ms; 2,000+ concurrent users at <1% error rate",
          "99.9% uptime across 7 production domains with zero-downtime releases",
          "Release time cut from 2 hours to 15 minutes; LCP improved ~40% (3.8 s → 2.2 s)"
        ]
      }
    },
    {
      id: "brandsetu",
      featured: true,
      category: "AI Agency Platform",
      name: "BrandSetu",
      period: "Live",
      desc: "Website and lead-generation platform for BrandSetu, a Mumbai digital agency that takes local businesses online and offers AI automation, AI agents, chatbots and voice agents.",
      tech: ["Next.js", "Tailwind CSS", "Vercel", "SEO / AEO"],
      links: { live: "https://brandsetu-two.vercel.app/" },
      details: {
        problem:
          "Local businesses (gyms, boutiques, clinics, restaurants, salons, coaching institutes) need a simple way to understand, scope and buy websites, SEO, marketing and AI automation.",
        solution:
          "A fast, SEO-optimised Next.js site with interactive self-serve tools that turn visitors into qualified leads.",
        features: [
          "Interactive project scope builder for prospective clients",
          "WhatsApp link generator and app development cost guide as free tools",
          "Service pages for AI automation, AI agent development, AI chatbots, AI voice agents and AI search (AEO)",
          "Free demo and free audit flows for lead capture",
          "Optimised for Google Search, Google Maps and local SEO"
        ]
      }
    },
    {
      id: "doodhvale",
      category: "Full-Stack · Sole Engineer",
      name: "Doodhvale Farms Web Platform",
      period: "2023 – 2025",
      desc: "The company's entire web stack, built and run single-handedly: customer portals, admin dashboards, product catalogues and payment flows.",
      tech: ["Next.js", "React", "Node.js", "Tailwind CSS", "Nginx", "AWS S3"],
      links: {},
      details: {
        problem:
          "The company needed customer-facing portals, internal dashboards and payment flows, with no other web engineer on the team.",
        solution:
          "As the sole engineer for 2+ years, I designed, built, deployed and secured every web product.",
        features: [
          "15+ full-stack applications and a reusable component library",
          "100+ REST APIs with JWT auth and SSR session handling",
          "Cron-based invoice generation and HDFC payment checkout",
          "Full deployment pipeline: Vercel, Linux/Nginx, AWS S3, DNS, SSL",
          "Nginx rate-limiting and WAF-style rules against malicious traffic"
        ]
      }
    },
    {
      id: "ml-pricing",
      category: "Machine Learning",
      name: "Real-Estate Price Prediction",
      period: "Technex, IIT (BHU) · 2022",
      desc: "A regression model that predicts property prices from listing features, tuned with GridSearchCV to 81.8% accuracy.",
      tech: ["Python", "Regression", "GridSearchCV"],
      links: { github: links.github },
      details: {
        problem: "Estimate fair real-estate prices from structured listing data.",
        solution: "Regression models with hyperparameters tuned using GridSearchCV.",
        features: ["Regression with GridSearchCV hyperparameter tuning", "Reached 81.8% accuracy"]
      }
    }
  ],
  more_projects: links.github
};
