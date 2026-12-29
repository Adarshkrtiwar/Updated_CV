const intro =
  "The toolkit I use to take an AI product from a customer conversation to a reliable production system: LLM orchestration and retrieval at the core, with a full-stack, cloud and DevOps foundation underneath.";

// Icon grid (icons live in /public/images)
const Proficient = [
  { id: 1, name: "Python", icon: "python-colored.svg" },
  { id: 2, name: "JavaScript", icon: "javascript.svg" },
  { id: 3, name: "Next.js", icon: "nextjs-colored.svg" },
  { id: 4, name: "React", icon: "react-colored.svg" },
  { id: 5, name: "Nodejs", icon: "nodejs-colored.svg" },
  { id: 6, name: "Expressjs", icon: "express-colored.svg" },
  { id: 7, name: "MongoDB", icon: "mongodb-colored.svg" },
  { id: 8, name: "MySQL", icon: "mysql-colored.svg" },
  { id: 9, name: "TailwindCSS", icon: "tailwindcss-colored.svg" },
  { id: 10, name: "Git", icon: "git-colored.svg" },
  { id: 11, name: "ReactQuery", icon: "reactquery-colored.png" },
  { id: 12, name: "MaterialUi", icon: "materialui-colored.svg" }
];

const categories = [
  {
    title: "AI / LLM Engineering",
    icon: "🧠",
    highlight: true,
    items: [
      "LLM agents",
      "Multi-agent orchestration",
      "LangGraph",
      "LangChain",
      "OpenAI GPT-4o function calling",
      "RAG",
      "Vector search",
      "Prompt engineering",
      "Vision / document AI",
      "Voice AI agents",
      "LLM evaluation & error analysis",
      "Agentic workflows",
      "Tool use / function calling",
      "Context engineering",
      "Grounding & hallucination reduction (cited RAG)",
      "Multimodal AI (vision + voice)",
      "Structured LLM outputs",
      "Production LLM deployment"
    ]
  },
  {
    title: "Forward Deployed / Client Delivery",
    icon: "🤝",
    highlight: true,
    items: [
      "Customer discovery",
      "Requirements scoping",
      "Solution architecture",
      "Stakeholder communication",
      "Rapid prototyping → production",
      "Data migration",
      "Technical demos",
      "Team leadership (10 engineers)",
      "POC → pilot → production",
      "Customer system integrations (payments, 3rd-party APIs, webhooks)",
      "Production debugging & incident ownership",
      "Parallel multi-client delivery"
    ]
  },
  {
    title: "Languages",
    icon: "💻",
    items: ["Python", "TypeScript", "JavaScript (ES6+)", "SQL", "C", "C++"]
  },
  {
    title: "Backend",
    icon: "⚙️",
    items: [
      "NestJS",
      "Node.js",
      "Express",
      "REST",
      "WebSockets",
      "Webhooks",
      "JWT auth",
      "RBAC",
      "Event-driven microservices",
      "Redis pub/sub",
      "Cron jobs"
    ]
  },
  {
    title: "Frontend",
    icon: "🎨",
    items: ["Next.js (SSR/ISR)", "React", "React Native", "Redux Toolkit", "React Query", "Tailwind CSS", "Material-UI"]
  },
  {
    title: "Data",
    icon: "🗄️",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Redis (caching, sessions, queues)", "TypeORM", "Mongoose"]
  },
  {
    title: "Cloud & DevOps",
    icon: "☁️",
    items: [
      "AWS (EC2, S3, RDS, CloudFront)",
      "Docker",
      "Docker Compose",
      "Kubernetes (Deployments, Services, HPA)",
      "Nginx",
      "PM2",
      "GitHub Actions",
      "Linux",
      "Sentry"
    ]
  },
  {
    title: "Payments & Practices",
    icon: "✅",
    items: ["HDFC Payment Gateway (production)", "PayPal", "System design", "Agile / Scrum", "Code review", "Jest"]
  }
];

// Honest "learning next" list, kept separate from proven skills
const exploring = ["Model Context Protocol (MCP)", "Claude / Anthropic API", "LLM observability & tracing", "Guardrails", "Fine-tuning"];

export const skillPageData = {
  exploring,
  Proficient,
  categories,
  intro
};
