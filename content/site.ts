export const site = {
  url: "https://adarsh-kr-tiwari.vercel.app",
  name: "Adarsh Kr Tiwari",
  role: "Full-stack AI engineer",
  company: "BuilderMonkey",
  location: "Deoria, Uttar Pradesh, India",
  availability: "30 days’ notice, negotiable",
  seeking: "Forward deployed and AI engineering roles",
  email: "adarsh7576061625@gmail.com",
  github: "https://github.com/Adarshkrtiwar",
  linkedin: "https://www.linkedin.com/in/adarsh-kr-tiwari-381002218",
  fixcars: "https://fixcars.ai",
};

export const metrics = [
  { value: "10,000+", label: "users served" },
  { value: "400+", label: "production APIs" },
  { value: "99.9%", label: "uptime across 7 domains" },
];

export const projects: { title: string; line: string; stack: string; links: [label: string, href: string][] }[] = [
  {
    title: "Ebliss Cloud",
    line: "A customer portal for virtual machines, networking and billing, and an admin portal to run it. Each tenant has its own PostgreSQL schema.",
    stack: "NestJS, Next.js, PostgreSQL, Redis, Docker, AWS",
    links: [
      ["Customer portal", "https://nexus.eblissinfosys.com/vm-compute"],
      ["Admin portal (login only)", "https://control.eblissinfosys.com/login"],
    ],
  },
  {
    title: "BuilderMonkey client platforms",
    line: "Four platforms, including Cony Car Rental and Proficient PR, taken from client requirements through migration and launch.",
    stack: "NestJS, Next.js, PostgreSQL, Redis pub/sub, AWS",
    links: [["service.buildermonkey.com", "https://service.buildermonkey.com"]],
  },
  {
    title: "Doodhvale Farms shop",
    line: "Online shop for a dairy that sells milk, ghee and oils. I was the company’s only web engineer until November 2025.",
    stack: "Shopify",
    links: [["shop.doodhvalefarms.com", "https://shop.doodhvalefarms.com/"]],
  },
  {
    title: "BrandSetu",
    line: "Site for a Mumbai web and marketing agency, with a project scope builder and a WhatsApp link generator.",
    stack: "Next.js, Tailwind CSS, Vercel",
    links: [["brandsetu-two.vercel.app", "https://brandsetu-two.vercel.app"]],
  },
];

export const roles: {
  company: string; title: string; dates: string; place: string; summary: string;
  metrics: [string, string][]; points: string[];
}[] = [
  {
    company: "BuilderMonkey",
    title: "Software Developer II, full-stack AI",
    dates: "Nov 2025 – present",
    place: "Ghaziabad",
    summary:
      "I co-lead a team of ten that runs several client platforms at once. I built FixCars.ai and own the AWS infrastructure.",
    metrics: [
      ["p95 latency", "320 ms → 180 ms"],
      ["release time", "2 h → 15 min"],
      ["LCP", "3.8 s → 2.2 s"],
      ["concurrent users", "2,000+ at <1% errors"],
    ],
    points: [
      "Built the FixCars.ai agent: LangGraph, six GPT-4o tools, retrieval over repair guidance, photo and voice input.",
      "Took four client platforms from requirements to production, including the migrations.",
      "Split a booking system into customer, admin and notification services over Redis pub/sub, with HDFC payments and 15+ permission levels.",
      "Cut latency with Redis caching, query tuning and CloudFront. Moved sessions into Redis so services scale behind Nginx.",
      "Automated the deployment pipelines, containerised the services and wrote the Kubernetes manifests that autoscale staging.",
      "Run sprint planning, architecture review and code review.",
    ],
  },
  {
    company: "Doodhvale Farms",
    title: "Associate Software Developer",
    dates: "Aug 2023 – Nov 2025",
    place: "New Delhi",
    summary:
      "The only engineer on every web product for more than two years. I joined as an intern in March 2023 and was promoted that August.",
    metrics: [
      ["applications", "15+"],
      ["REST APIs", "100+"],
    ],
    points: [
      "Built customer portals, admin dashboards and product catalogues in Next.js, on a shared component library.",
      "Wrote the APIs behind them: JWT auth, scheduled invoices and HDFC checkout.",
      "Ran hosting, DNS, SSL and releases. Added Nginx rate limits and filtering rules against malicious traffic.",
    ],
  },
  {
    company: "Technex, IIT (BHU)",
    title: "Machine Learning Intern",
    dates: "Jun – Jul 2022",
    place: "",
    summary: "Built a property price model in Python: regression, tuned with GridSearchCV.",
    metrics: [["accuracy", "81.8%"]],
    points: [],
  },
];

export const skills = [
  ["AI", "LangGraph, LangChain, GPT-4o function calling, RAG, vector search, vision, voice agents, output evaluation"],
  ["Languages", "Python, TypeScript, JavaScript, SQL, C, C++"],
  ["Backend", "NestJS, Node.js, Express, WebSockets, webhooks, JWT, RBAC, Redis pub/sub"],
  ["Frontend", "Next.js, React, React Native, Redux Toolkit, React Query, Tailwind CSS"],
  ["Data", "PostgreSQL, MySQL, MongoDB, Redis, TypeORM, Mongoose"],
  ["Infrastructure", "AWS (EC2, S3, RDS, CloudFront), Docker, Kubernetes, Nginx, GitHub Actions, Linux, Sentry"],
  ["Payments", "HDFC Payment Gateway, PayPal"],
];
