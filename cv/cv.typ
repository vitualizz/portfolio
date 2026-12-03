#import "@preview/tiaoma:0.4.0"

#let ink = rgb("#14110d")
#let soft = rgb("#5f5849")
#let hair = rgb("#e4ddcd")
#let accent = rgb("#d4a72c")
#let marker = rgb("#f8e39a")
#let paper = rgb("#fbf8f1")

#let display = "Bricolage Grotesque"
#let mono = "JetBrains Mono"

#let ask-question = "¿Qué experiencia tiene Lee con agentes de IA?"
#let ask-url = "https://vitualizz.vercel.app/es/?ask=%C2%BFQu%C3%A9%20experiencia%20tiene%20Lee%20con%20agentes%20de%20IA%3F#ai"

#set document(
  title: "Lee Palacios — CV",
  author: "Lee Palacios",
  keywords: ("AI Engineer", "Forward Deployed Engineer", "Agentes de IA", "LLM", "Python", "TypeScript"),
)
#set page(paper: "a4", margin: (x: 16mm, top: 14mm, bottom: 12mm))
#set text(font: "DM Sans 9pt", size: 10pt, fill: ink, lang: "es", hyphenate: false)
#set par(leading: 0.5em, spacing: 0.6em, justify: false)
#set list(marker: text(fill: accent, weight: 700)[–], indent: 1pt, body-indent: 5pt, spacing: 0.5em)

#show heading: set text(font: display)
#show heading.where(level: 1): it => block(above: 7pt, below: 5pt, text(font: "Bricolage Grotesque 96pt", weight: 800, size: 31pt, tracking: -0.025em, it.body))
#show heading.where(level: 2): it => block(above: 14pt, below: 7pt, sticky: true, grid(
  columns: (auto, 1fr),
  column-gutter: 7pt,
  align: horizon,
  [#box(circle(radius: 2.3pt, fill: accent))#h(6pt)#text(weight: 700, size: 11pt, it.body)],
  line(length: 100%, stroke: 0.5pt + hair),
))

#let hl(body) = highlight(fill: marker, top-edge: "x-height", bottom-edge: -0.2em, extent: 0.1em, body)

#let sparkle = image(
  bytes("<svg xmlns='http://www.w3.org/2000/svg' viewBox='4 2 16 16'><path d='M12 2 L13.5 8.5 L20 10 L13.5 11.5 L12 18 L10.5 11.5 L4 10 L10.5 8.5 Z' fill='#d4a72c'/></svg>"),
  format: "svg",
  height: 7pt,
)

#let signal-rule = block(above: 9pt, below: 9pt, width: 100%, height: 6pt, {
  place(horizon + left, line(length: 100%, stroke: 0.5pt + hair))
  place(horizon + left, line(length: 40%, stroke: 1.3pt + gradient.linear(accent, accent.transparentize(100%))))
  place(horizon + left, dx: -3pt, circle(radius: 3pt, fill: accent))
})

#let ask-card = link(ask-url, box(
  fill: paper,
  stroke: 0.6pt + hair,
  radius: 10pt,
  inset: 7pt,
  grid(
    columns: (40mm, 19mm),
    column-gutter: 8pt,
    align: horizon,
    align(left, stack(
      spacing: 5pt,
      text(font: mono, size: 6.6pt, fill: soft, tracking: 0.08em)[#box(baseline: 0.5pt, sparkle)#h(3pt)PREGÚNTALE A MI CV],
      text(size: 8.8pt, weight: 500, ask-question),
      text(size: 7.2pt, fill: soft)[Responde mi propio agente en vitualizz.vercel.app →],
    )),
    tiaoma.qrcode(ask-url, width: 19mm, fill: ink),
  ),
))

#let role(company, title, dates, live: false, body) = block(above: 11pt, below: 0pt, breakable: false, {
  [#text(font: display, weight: 700, size: 10.6pt, company)#text(fill: soft)[ — ]#text(weight: 500, fill: soft, title) \ #text(size: 8.4pt, fill: soft)[#dates#if live [#h(4pt)#box(baseline: -1pt, circle(radius: 2pt, fill: accent))]]]
  v(4pt, weak: true)
  body
})

#grid(
  columns: (1fr, auto),
  align: (left + bottom, right + bottom),
  [
    #text(font: mono, size: 7.2pt, fill: soft, tracking: 0.08em)[LIMA, PERÚ · ESPAÑOL NATIVO · INGLÉS B2]
    = Lee Palacios
    #text(font: display, weight: 500, size: 13.5pt)[AI Engineer · #hl[Forward Deployed Engineer]]
  ],
  ask-card,
)
#v(3pt)
#text(size: 8.6pt, fill: soft)[#link("mailto:vitualizz@gmail.com")[#"vitualizz@gmail.com"] · +51 932 344 598 · #link("https://www.linkedin.com/in/vitualizz")[linkedin.com/in/vitualizz] · #link("https://github.com/vitualizz")[github.com/vitualizz] · #link("https://vitualizz.vercel.app/es/")[vitualizz.vercel.app]]

#signal-rule

#text(size: 10.5pt)[Diseño, programo y llevo a producción agentes de IA en WhatsApp para inmobiliarias: en el piloto, 1 de cada 3 conversaciones terminó en visita agendada y el costo por conversación bajó a la mitad. +8~años construyendo software, 6 de ellos en proptech.]

== Experiencia

#role("Sperant", "AI Engineer / FDE", "Jun 2026 – Presente · CRM inmobiliario · segunda etapa", live: true)[
  - Construí solo y desde cero 2 agentes de IA en WhatsApp (captación y postventa) con Litestar (Python), tool calling, RAG con pgvector y handoff a un asesor humano.
  - Armé el sistema omnicanal con la API oficial de WhatsApp (Meta) y revisé los requisitos de Tech Provider.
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

#grid(
  columns: (27mm, 1fr),
  row-gutter: 5pt,
  ..(
    ("IA aplicada", "Agentes de IA, LLMs (OpenAI, Claude), tool calling, RAG (pgvector), evals, Langfuse, n8n"),
    ("Lenguajes", "Python, TypeScript, JavaScript, Ruby, SQL"),
    ("Backend", "Litestar, FastAPI, Node.js, Express, Rails · REST, GraphQL, webhooks, WhatsApp Business API"),
    ("Frontend", "React, Next.js, Vue.js, React Native"),
    ("Datos", "PostgreSQL, MySQL, Redis, BullMQ"),
    ("Cloud / DevOps", "AWS (Lambda, Serverless), Azure, Docker, Kamal, CI/CD"),
  ).map(((k, v)) => (text(weight: 700, fill: soft, size: 8.6pt, k), v)).flatten(),
)

== Formación

Autodidacta: aprendí trabajando en producto real y leyendo documentación · Cursos: AWS Cloud Practitioner Essentials (AWS Training), Data Science (Coderhouse)

#v(1fr)
#align(right, text(size: 8.6pt, fill: soft)[_(Y sí, también soy fan de los gatitos.)_ #h(2pt) #text(font: mono, size: 8pt, features: (calt: 0))[=^..^=]])
