#import "template.typ": *

#show: cv.with(
  lang: "en",
  title: "Lee Palacios — Resume",
  keywords: ("AI Engineer", "Full Stack", "Forward Deployed Engineer", "AI Agents", "LLM", "Python", "TypeScript"),
  meta: "LIMA, PERU · UTC−5 · SPANISH NATIVE · ENGLISH B2",
  headline: [AI Engineer · #hl[Forward Deployed Engineer]],
  ask: (
    kicker: "ASK MY RESUME",
    question: "What experience does Lee have with AI agents?",
    footer: "My own agent answers at vitualizz.vercel.app →",
    url: "https://vitualizz.vercel.app/en/?ask=What%20experience%20does%20Lee%20have%20with%20AI%20agents%3F#ai",
    home: "https://vitualizz.vercel.app/en/",
  ),
  summary: [I build software end to end, from backend to UI, and today I take WhatsApp AI agents to production: I cut their cost per conversation in half. 8+~years building software, 6 of them in proptech.],
)

== Experience

#role("Sperant", "AI Engineer / FDE", "Jun 2026 – Present · real estate CRM · second stint", live: true)[
  - Single-handedly built the CRM's AI agent ecosystem from scratch, on its multi-company rules and Meta's official WhatsApp API: a basic agent that manages its channels now takes #hl[under 5 minutes] to create.
  - On top of it, launched 2 WhatsApp agents (lead capture and after-sales) with Litestar (Python), tool calling, RAG on pgvector and handoff to a human advisor.
  - Launched the lead capture pilot: #hl[\~500 conversations in week one] and #hl[1 in 3 booked a visit].
  - Cut cost per conversation from #hl[\$1.20 to \$0.60 (−50%)] through caching, prompt and flow optimization, tracking cost in Langfuse and quality with evals.
  - Created a reusable agent standard adapted per client: #hl[1 already uses it and 5 are interested].
]

#role("Patrimore", "Senior Fullstack Engineer", "Oct 2025 – May 2026 · financial advisory and planning")[
  - Automated real-time categorization of thousands of income and expense items with AI and FastAPI.
  - Unified Zoho and Bsale into a single invoicing tool, preventing critical billing errors.
]

#role("Inmology", "Founder & AI Engineer", "May 2025 – Dec 2025 · AI startup for real estate · part-time from Oct 2025")[
  - Took the startup to its first clients with a lead capture agent system designed from scratch.
  - Led a team of 2 developers: roadmap, code review and quality.
]

#role("ComunidadFeliz.com", "Developer Full Stack Senior L1", "May 2024 – Apr 2025 · building management software")[
  - Led a Next.js chat for residents that #hl[cut support load by 30%].
  - Optimized critical SQL queries: #hl[−60% response time] on the highest-traffic endpoints.
]

#role("Influgo", "Tech Lead · Freelance", "Dec 2023 – Mar 2025")[
  - Built the influencer campaign system from scratch.
]

#role("GoJom (Y Combinator W22)", "Backend Developer & DevOps Engineer", "Feb 2022 – Mar 2024 · real estate metasearch")[
  - Migrated the property appraisal service to AWS Lambda (Serverless), saving #hl[\$1,000 a month].
  - Scaled the backend from #hl[100 to 10K+ active users] with Node.js, Redis and BullMQ microservices.
]

#role("Sperant (EterniaSoft)", "Full Stack Developer (CRM & Mobile App)", "Jan 2018 – Jan 2022 · first stint")[
  - Designed the CRM's webhooks and third-party integrations (such as Sendpulse) and the serverless backend (AWS Lambda) for its React Native app.
]

== Skills

#skills(
  ("Applied AI", "AI agents, LLMs (OpenAI, Claude), tool calling, RAG (pgvector), evals, Langfuse, n8n"),
  ("Programming", "Python, TypeScript, JavaScript, Ruby, SQL"),
  ("Backend", "Litestar, FastAPI, Node.js, Express, Rails · REST, GraphQL, webhooks, WhatsApp Business API"),
  ("Frontend", "React, Next.js, Vue.js, React Native"),
  ("Data", "PostgreSQL, MySQL, Redis, BullMQ"),
  ("Cloud / DevOps", "AWS (Lambda, Serverless), Azure, Docker, Kamal, CI/CD"),
  ("Languages", "Spanish (native), English (B2: strong reading and writing)"),
)

== Education

Self-taught: learned by building real products and reading documentation · Courses: AWS Cloud Practitioner Essentials (AWS Training), Data Science (Coderhouse)

#signoff[(And yes, I'm also a cat person.)]
