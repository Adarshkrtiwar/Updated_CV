export const site = {
  url: "https://adarsh-kr-tiwari.vercel.app",
  name: "Adarsh Kr Tiwari",
  role: "Full-stack AI engineer",
  company: "BuilderMonkey",
  location: "India",
  authorisation: [
    "UK: visa sponsorship required",
    "US: visa sponsorship required",
    "Open to relocation, available in [X] weeks",
  ],
  seeking: "Forward deployed and AI engineering roles",
  email: "adarsh7576061625@gmail.com",
  whatsapp: "https://wa.me/916377544705",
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
    links: [["brandsetu-agency.vercel.app", "https://brandsetu-agency.vercel.app"]],
  },
];

/** How client work runs, shown on the homepage. */
export const clientWork = [
  ["Requirements", "I run requirements sessions directly with founders and client stakeholders."],
  ["Scope", "Clients often start with a problem, not a specification. I turn it into a scope the team can build. [ONE REAL EXAMPLE: WHAT THEY ASKED FOR, WHAT WE BUILT]"],
  ["Changes", "Requirements move mid-build. [WHAT I DO WHEN THEY DO, WITH ONE REAL EXAMPLE]"],
  ["Delivery", "I have taken four client platforms from first call to production: Cony Car Rental, Rental Confirmation, Proficient PR and service.buildermonkey.com."],
  ["After launch", "I own the AWS infrastructure for seven live domains, so problems after launch come to me."],
];

/** Architectural calls. What was chosen is from the resume; the alternative and the reason are Adarsh's to fill in. */
export const decisions = [
  {
    title: "One database schema per tenant",
    where: "Ebliss Cloud",
    chose: "Each tenant gets its own PostgreSQL schema, a namespaced Redis cache and permissions read from JWT claims.",
    rejected: "[ALTERNATIVE CONSIDERED]",
    why: "[REASON, AND WHAT IT COST]",
  },
  {
    title: "Redis pub/sub between booking services",
    where: "BuilderMonkey",
    chose: "Customer, admin and notifications run as three services and pass status updates as events.",
    rejected: "[ALTERNATIVE CONSIDERED]",
    why: "[REASON, AND WHAT IT COST]",
  },
  {
    title: "Sessions in Redis",
    where: "BuilderMonkey",
    chose: "Services hold no session state, so more of them can run behind Nginx.",
    rejected: "[ALTERNATIVE CONSIDERED]",
    why: "[REASON, AND WHAT IT COST]",
  },
  {
    title: "One agent, six narrow tools",
    where: "FixCars.ai",
    chose: "LangGraph runs the reasoning. GPT-4o picks from six function-calling tools, each with one job.",
    rejected: "[ALTERNATIVE CONSIDERED]",
    why: "[REASON, AND WHAT IT COST]",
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
    place: "Ghaziabad, India",
    summary:
      "I co-lead a team of ten that runs several client platforms at once. I run architecture and code review, built FixCars.ai and own the AWS infrastructure.",
    metrics: [
      ["p95 latency", "320 ms → 180 ms"],
      ["release time", "2 h → 15 min"],
      ["LCP", "3.8 s → 2.2 s"],
      ["concurrent users", "2,000+ at <1% errors"],
    ],
    points: [
      "API latency was 320 ms at p95. [WHAT WAS SLOW.] I chose Redis caching, query tuning and CloudFront over [ALTERNATIVE], and accepted [TRADE-OFF]. It is now 180 ms.",
      "Releases took two hours. I put [TIME SPENT] into automated pipelines ahead of [WORK THAT WAITED]. A release now takes 15 minutes, with no downtime.",
      "Pages took 3.8 s to show their main content. I moved them to server rendering and incremental regeneration behind CloudFront, and accepted [TRADE-OFF]. They now take 2.2 s.",
      "I containerised the services and wrote Kubernetes manifests that autoscale staging. Production runs on [WHAT IT RUNS ON], because [REASON].",
    ],
  },
  {
    company: "Doodhvale Farms",
    title: "Associate Software Developer",
    dates: "Aug 2023 – Nov 2025",
    place: "New Delhi, India",
    summary:
      "The only engineer on every web product for more than two years, so every technical call was mine. I joined as an intern in March 2023 and was promoted that August.",
    metrics: [
      ["applications", "15+"],
      ["REST APIs", "100+"],
    ],
    points: [
      "One engineer had to maintain more than 15 applications. I built a shared component library instead of [ALTERNATIVE]. It cost [TIME SPENT] and saved [TIME OR WORK SAVED].",
      "I ran hosting, DNS, SSL and releases myself instead of [ALTERNATIVE]. The cost was [TRADE-OFF].",
      "Production was getting malicious traffic. I added rate limits and filtering rules in Nginx rather than [ALTERNATIVE]. [WHAT CHANGED.]",
    ],
  },
  {
    company: "Technex, IIT (BHU)",
    title: "Machine Learning Intern",
    dates: "Jun – Jul 2022",
    place: "",
    summary:
      "Built a property price model in Python. I chose regression tuned with GridSearchCV over [ALTERNATIVE], because [REASON].",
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
  ["Payments", "HDFC Bank payment gateway, PayPal"],
];
