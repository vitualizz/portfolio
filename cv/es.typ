#import "template.typ": *

#show: cv.with(
  lang: "es",
  title: "Lee Palacios — CV",
  keywords: ("AI Engineer", "Full Stack", "Forward Deployed Engineer", "Agentes de IA", "LLM", "Python", "TypeScript"),
  meta: "LIMA, PERÚ · ESPAÑOL NATIVO · INGLÉS B2",
  headline: [AI Engineer · #hl[Forward Deployed Engineer]],
  ask: (
    kicker: "PREGÚNTALE A MI CV",
    question: "¿Qué experiencia tiene Lee con agentes de IA?",
    footer: "Responde mi propio agente en vitualizz.vercel.app →",
    url: "https://vitualizz.vercel.app/es/?ask=%C2%BFQu%C3%A9%20experiencia%20tiene%20Lee%20con%20agentes%20de%20IA%3F#ai",
    home: "https://vitualizz.vercel.app/es/",
  ),
  summary: [Programo de punta a punta, del backend a la UI, y hoy llevo agentes de IA en WhatsApp a producción: bajé su costo por conversación a la mitad. +8~años construyendo software, 6 de ellos en proptech.],
)

== Experiencia

#role("Sperant", "AI Engineer / FDE", "Jun 2026 – Presente · CRM inmobiliario · segunda etapa", live: true)[
  - Construí solo y desde cero el ecosistema de agentes de IA del CRM, sobre sus reglas multiempresa y la API oficial de WhatsApp: hoy un agente básico con sus canales se crea en #hl[menos de 5 minutos].
  - Sobre él lancé 2 agentes en WhatsApp (captación y postventa) con Litestar (Python), tool calling, RAG con pgvector y handoff a un asesor humano.
  - Lancé el piloto de captación: #hl[\~500 conversaciones en la primera semana] y #hl[1 de cada 3 agendó visita].
  - Bajé el costo por conversación de #hl[US\$1.20 a US\$0.60 (−50%)] con caché, prompts y flujos optimizados, trazando el costo en Langfuse y la calidad con evals.
  - Creé un estándar de agente adaptable a cada inmobiliaria: #hl[1 ya lo usa y 5 están interesadas].
]

#role("Patrimore", "Senior Fullstack Engineer", "Oct 2025 – May 2026 · asesoría y planificación financiera")[
  - Automaticé con IA y FastAPI la categorización en tiempo real de miles de ingresos y egresos.
  - Unifiqué Zoho y Bsale en un solo gestor de boletas, previniendo errores críticos de facturación.
]

#role("Inmology", "Founder & AI Engineer", "May 2025 – Dic 2025 · startup de IA para inmobiliarias · medio tiempo desde Oct 2025")[
  - Llevé la startup a sus primeros clientes con un sistema de agentes de captación diseñado desde cero.
  - Lideré un equipo de 2 desarrolladores: roadmap, code review y calidad.
]

#role("ComunidadFeliz.com", "Developer Full Stack Senior L1", "May 2024 – Abr 2025 · software de administración de edificios")[
  - Lideré un chat en Next.js para residentes que redujo #hl[30% la carga de soporte].
  - Optimicé consultas SQL críticas: #hl[−60% en tiempos de respuesta] en los endpoints con más tráfico.
]

#role("Influgo", "Tech Lead · Freelance", "Dic 2023 – Mar 2025")[
  - Construí desde cero el sistema de campañas para influencers.
]

#role("GoJom (Y Combinator W22)", "Backend Developer & DevOps Engineer", "Feb 2022 – Mar 2024 · metabuscador inmobiliario")[
  - Migré el tasador inmobiliario a AWS Lambda (Serverless), ahorrando #hl[US\$1,000 al mes].
  - Escalé el backend de #hl[100 a 10K+ usuarios activos] con microservicios en Node.js, Redis y BullMQ.
]

#role("Sperant (EterniaSoft)", "Full Stack Developer (CRM y App Móvil)", "Ene 2018 – Ene 2022 · primera etapa")[
  - Diseñé los webhooks e integraciones con terceros del CRM (como Sendpulse) y el backend serverless (AWS Lambda) de su app en React Native.
]

== Habilidades

#skills(
  ("IA aplicada", "Agentes de IA, LLMs (OpenAI, Claude), tool calling, RAG (pgvector), evals, Langfuse, n8n"),
  ("Lenguajes", "Python, TypeScript, JavaScript, Ruby, SQL"),
  ("Backend", "Litestar, FastAPI, Node.js, Express, Rails · REST, GraphQL, webhooks, WhatsApp Business API"),
  ("Frontend", "React, Next.js, Vue.js, React Native"),
  ("Datos", "PostgreSQL, MySQL, Redis, BullMQ"),
  ("Cloud / DevOps", "AWS (Lambda, Serverless), Azure, Docker, Kamal, CI/CD"),
)

== Formación

Autodidacta: aprendí trabajando en producto real y leyendo documentación · Cursos: AWS Cloud Practitioner Essentials (AWS Training), Data Science (Coderhouse)

#signoff[(Y sí, también soy fan de los gatitos.)]
