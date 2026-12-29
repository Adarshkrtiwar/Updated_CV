# Adarsh Kr Tiwari — Full-Stack AI Engineer / Forward Deployed Engineer

Personal portfolio: https://adarsh-kr-tiwari.vercel.app/

Full-Stack AI Engineer with 3.5+ years of owning production systems end to end, from client requirements and architecture to deployment and reliability.

- **FixCars.ai** (https://fixcars.ai): a live multi-agent LLM product (LangGraph, 6 GPT-4o function-calling tools, RAG, vision, voice)
- Co-lead a 10-engineer team at BuilderMonkey delivering client platforms on NestJS, Next.js, PostgreSQL, Redis and AWS for 10,000+ active users
- 400+ production APIs · p95 320 ms → 180 ms · 99.9% uptime across 7 domains · releases 2 h → 15 min

## Site structure

| Page | Content source |
| --- | --- |
| Home | `constants/page-data/home.js` |
| About | `constants/page-data/about.js` |
| Experience | `constants/page-data/experience.js` |
| Skills | `constants/page-data/skills.js` |
| Projects | `constants/page-data/projects.js` |
| Contact | `constants/page-data/contact.js` |

All copy lives in `constants/page-data/`. Edit those files to update the site.

## Run locally

```bash
npm install
npm run dev
```

Built with Next.js, Tailwind CSS and react-spring. Deployed on Vercel.
