import type { LanguageLocale } from 'src/types/I18n.types'

const locale: LanguageLocale = {
  nav: {
    about_me: 'Sobre mí',
    ai: 'Lee IA',
    projects: 'Proyectos',
    xp: 'Experiencia',
    contact_me: 'Contacto',
    blog: 'Blog',
    resume_label: 'Currículum',
    switch_language: 'Cambiar idioma',
    language_option: 'Cambiar a {language}',
    toggle_theme: 'Cambiar tema',
    menu: 'Menú',
    open_menu: 'Abrir menú',
    close_menu: 'Cerrar menú',
    main_navigation: 'Navegación principal',
    mobile_navigation: 'Navegación móvil'
  },
  home: {
    about_title: 'Programo desde los 12.',
    ai_title: 'Mi IA responde por mí.',
    ai_subtitle:
      'La armé yo, con un router y cuatro agentes. Responde con lo que hay en mi CV y en mi blog.',
    projects_title: "Lo que construí<br/><span class='hl'>y qué cambió.</span>",
    xp_title: "Dónde he<br/><span class='hl'>trabajado.</span>",
    xp_present: 'Actualidad',
    blog_title: 'Lo que escribo',
    blog_subtitle: 'Lo que aprendo construyendo agentes y backends.',
    contact_title: 'Escríbeme.<br/>Te respondo yo, no mi IA.',
    contact_subtitle:
      'Si tu equipo necesita a alguien senior que entienda el problema y lo construya, cuéntame qué están haciendo.',
    paused_label: 'pausado',
    footer_location_line: 'Lima, UTC−5. Español e inglés.',
    quote_text:
      'Escribir código es lo fácil. Lo difícil es que tu equipo lo entienda el lunes.',
    stack_legend_core: 'Core',
    stack_legend_strong: 'Sólido',
    stack_legend_learn: 'Aprendiendo',
    build_title: 'El log real',
    build_subtitle:
      'Tal como pasó, de la idea al PR. Se escribe mientras haces scroll y cada paso lleva la decisión que tomé o la que delegué.',
    build_step: 'Paso {n}/{total}',
    build_decides: 'Lee decide:',
    build_summary: 'De la idea al PR en {h} h · {n} commits',
    build_lighthouse: 'Lighthouse móvil: {a} → {b}',
    build_pr_cta: 'Ver el PR en GitHub',
    build_contact_cta: '¿Quieres este ritmo en tu equipo? Hablemos',
    build_new_tab: '(se abre en una pestaña nueva)'
  },
  presentation: {
    headline:
      "Del problema al<br/><span class='hl'>software que funciona.</span>",
    profession: 'Senior Software Engineer',
    description:
      "<span class='hl'>Más de 7 años</span> en startups de Latinoamérica: entiendo qué necesita el negocio y lo construyo con Rails, Python y React.",
    ask_label: 'Pregúntale a mi IA',
    ask_placeholder: 'Pregúntale a mi IA sobre mí',
    ask_submit: 'Preguntar',
    figure_alt: 'Ilustración de Lee Palacios con sus tres gatos'
  },
  about_me: {
    timeline: [
      {
        mark: '12',
        label: 'años · origamis',
        text: 'Quería vender origamis por internet. Mi primer HTML fue una página de producto.'
      },
      {
        mark: '15',
        label: 'años · ya cobraba',
        text: 'Me pagaban por programar, sin saber que eso era un oficio.'
      },
      {
        mark: '7+',
        label: 'años en startups',
        text: "De <strong class='text-ink'>developer</strong> a <strong class='text-ink'>Tech Lead</strong> y luego a <strong class='text-ink'>Senior IC</strong>. En el camino fundé mi propia startup."
      },
      {
        mark: 'Hoy',
        label: 'Senior Software Engineer',
        text: "Trabajo como lo que hoy llaman <strong class='text-ink'>forward deployed engineer</strong>: me siento con quien tiene el problema y escribo el software que lo resuelve, del schema a la UI. Si un <b class='text-mint'>agente o un LLM</b> ayuda, lo sumo."
      }
    ],
    mini_note:
      'PD: mis tres gatos revisan cada PR antes que cualquier humano. Aún no me han aprobado un rebase --force.',
    stack_footer:
      '→ prefiero <b>conocer una herramienta a fondo</b> que coleccionar 20 logos en el CV.',
    stack_label: 'Stack principal',
    terminal_open: 'Abrir terminal',
    terminal_close: 'Cerrar terminal'
  },
  terminal: {
    placeholder: 'escribe un comando, por ejemplo: help',
    input_label: 'Comando para la terminal',
    tabs_label: 'Categorías del stack',
    help: 'comandos: help, ls, cat <archivo>, cd <carpeta>, whoami, ask <pregunta>, meow, clear',
    not_found: 'comando no encontrado: {cmd}. Escribe help.',
    no_file: 'no existe: {file}. Prueba ls.',
    whoami:
      'lee · Senior Software Engineer · 7+ años, 20+ proyectos en producción, 3 gatos · Lima',
    cd_done: 'ahora en ~/stack/{dir}',
    cd_missing: 'carpeta no encontrada: {dir}. Prueba ls stack.',
    ask_sent: 'pregunta enviada a Lee IA. Bajando a la respuesta.',
    ask_empty: 'uso: ask <tu pregunta>',
    meow: 'miau. se escaparon unos gatos.',
    contact_lines: [
      'github:   https://github.com/vitualizz',
      'linkedin: https://linkedin.com/in/vitualizz',
      'formulario: escribe "contact" o baja al final de la página'
    ],
    open_done: 'abriendo {name} en una pestaña nueva',
    open_missing: 'proyecto no encontrado: {name}. Prueba cat projects.txt',
    theme_done: 'tema: {theme}',
    accent_done: 'acento: {accent}',
    accent_missing: 'acentos disponibles: yellow, coral, mint, violet',
    welcome: 'escribe help o pulsa Tab para autocompletar'
  },
  palette: {
    hint: 'Pulsa ⌘K',
    title: 'Paleta de comandos',
    placeholder: 'Escribe un comando o una pregunta para la IA…',
    group_go: 'Ir a',
    group_do: 'Acciones',
    group_ask: 'Preguntar a Lee IA',
    ask_prefix: 'Preguntar:',
    empty: 'Sin comandos. Pulsa Enter para preguntárselo a la IA.',
    go_about: 'Sobre mí',
    go_ai: 'Pregúntale a Lee',
    go_projects: 'Proyectos',
    go_xp: 'Experiencia',
    go_blog: 'Blog',
    go_contact: 'Contacto',
    toggle_theme: 'Cambiar tema claro / oscuro',
    accent_yellow: 'Acento amarillo',
    accent_coral: 'Acento coral',
    accent_mint: 'Acento menta',
    accent_violet: 'Acento violeta',
    switch_lang: 'Switch to English',
    download_cv: 'Descargar currículum',
    open_github: 'Abrir GitHub',
    open_linkedin: 'Abrir LinkedIn',
    meow: 'Soltar gatos'
  },
  projects: {
    ask_about: 'Pregúntale a Lee IA',
    ask_about_sr: ' sobre {title}',
    ask_about_question:
      'Cuéntame sobre {title}: qué problema resolvía, qué hizo Lee y con qué stack.',
    view_site: 'Ver sitio',
    view_code: 'Ver código',
    view_linkedin: 'Ver en LinkedIn',
    view_store: 'Ver en Google Play',
    new_tab: '(se abre en una pestaña nueva)',
    index_label: 'Índice de proyectos',
    shot_alt: 'Captura de {title}',
    others_title: 'Otros proyectos',
    skip: 'Saltar proyectos'
  },
  footer: {
    thanks: 'Con amor @vitualizz'
  },
  blog: {
    read_article: 'Leer artículo',
    back_to_blog: '← Volver al blog',
    min_read: 'min de lectura',
    see_all: 'Ver todos los posts',
    index_title: 'Notas del campo de batalla',
    index_subtitle:
      'Lo que voy aprendiendo construyendo backends, agentes y SaaS en producción. Sin hype, sin "10 razones por las que…" — solo código, decisiones y a veces los tres gatos opinando al lado.',
    filter_label: 'Filtrar',
    filter_all: 'Todo',
    filter_search_placeholder: 'Buscar entre los posts...',
    featured_label: 'Último post',
    closer_title: '¿Quieres recibir los nuevos posts antes que nadie?',
    closer_text:
      'Por ahora no tengo newsletter — pero puedes seguirme en GitHub o LinkedIn, y si te gustó algo, escríbeme. Respondo a todo lo que llega.',
    closer_github: 'Seguirme en GitHub',
    closer_contact: 'Escríbeme',
    mascot_text: 'fin de la lista — vuelve pronto, los gatos también escriben',
    empty_title: 'Ningún post coincide',
    empty_text:
      'Prueba con otro tag o limpia la búsqueda. Los gatos también se confunden a veces.',
    follow_label: 'Mantente en contacto',
    follow_title: '¿Quieres seguir en contacto?',
    follow_body:
      'Si te sirvió este post, la mejor forma de seguir mi trabajo es GitHub y LinkedIn — publico ahí primero.',
    follow_github: 'Seguirme en GitHub',
    follow_linkedin: 'Conectar en LinkedIn',
    post_nav_prev: '← Anterior',
    post_nav_next: 'Siguiente →',
    more_posts_title: 'Otras cosas que escribí',
    share_prompt: '¿Te sirvió?',
    share_cta: 'Compartir',
    contact_cta: 'Escríbeme',
    toc_title: 'En este post',
    ai_title: 'Pregúntale a Lee IA sobre este post',
    ai_intro:
      'Un asistente que leyó este post y responde como si fuera yo. Haz preguntas técnicas o pide un resumen.',
    ai_placeholder: 'Pregunta sobre el post…',
    ai_send: 'Enviar',
    ai_user: 'TÚ',
    ai_error: 'Algo se cayó. Intenta de nuevo.',
    ai_empty: 'No pude generar una respuesta.',
    ai_open: 'Preguntar a la IA',
    ai_close: 'Cerrar',
    ai_ask_selection: 'Preguntar sobre esto',
    ai_selection_prompt: 'Explícame esta parte del post: «{text}»',
    ai_suggestions: [
      'Resúmeme el post en 3 líneas',
      '¿Cuál es el punto más importante?',
      '¿Cómo aplicar esto en producción?'
    ],
    author_line: 'Senior Software Engineer. Lima.'
  },
  ai: {
    greeting:
      'Pregúntame lo que quieras sobre mi trabajo. Por ejemplo, <b class="hl">Postgres</b> o <b class="hl">agentes de IA</b>.',
    hint: 'Toca un tema de arriba o escribe tu pregunta.',
    input_placeholder: 'Escribe tu pregunta…',
    send_aria: 'Enviar',
    thinking: 'pensando...',
    error_fallback: 'No pude procesar tu pregunta. Intenta de nuevo.',
    crash_fallback:
      'Ups, algo se cayó. Escríbeme directo por el formulario de contacto.',
    user_avatar: 'TÚ',
    consulting: 'consultando',
    sources_label: 'Fuentes',
    agent_experience: 'experiencia',
    agent_projects: 'proyectos',
    agent_skills: 'stack',
    agent_blog: 'blog',
    pipe_caption: 'Un router lee tu pregunta y elige qué agentes consultar.',
    pipe_router: 'router',
    pipe_answer: 'respuesta',
    pipe_retrieve: 'consulta datos',
    pipe_direct: 'directo',
    pipe_not_used: 'no usado',
    pipe_consulted: 'consultado',
    pipe_no_data: 'sin datos',
    pipe_conf_high: 'confianza alta',
    pipe_conf_low: 'confianza baja',
    pipe_error: 'error',
    pipe_build_link: 'Cómo la armé →',
    noscript: 'Lee IA necesita JavaScript para responder.',
    disclaimer: 'Se puede equivocar. Si es importante,',
    disclaimer_link: 'escríbeme directo.',
    tabs: {
      backend: '¿Cuál fue tu proyecto backend más difícil?',
      ai_builder: '¿Cómo usas LLMs y agentes en tus proyectos?',
      postgres: 'Tengo una query lenta en Postgres. ¿Por dónde empiezas?',
      culture: '¿En qué tipo de equipo trabajas mejor?'
    },
    tab_labels: {
      backend: 'Backend',
      ai_builder: 'Agentes',
      postgres: 'Postgres',
      culture: 'Equipo'
    }
  },
  contact_modal: {
    close_aria: 'Cerrar',
    title: '¿Qué están construyendo?',
    subtitle:
      'Respondo en menos de 24 horas hábiles. Para algo urgente, ping también por LinkedIn.',
    name_label: 'Tu nombre',
    name_placeholder: 'ej. Ana Pérez',
    email_label: 'Email',
    email_placeholder: 'tu@email.com',
    message_label: 'Mensaje',
    message_placeholder: 'El rol o el proyecto, el stack y los plazos...',
    submit: 'Enviar mensaje',
    submitting: 'Enviando...',
    submit_error: 'Error — intenta de nuevo',
    success_title: '¡Mensaje enviado!',
    success_text: 'Te contesto en menos de 24h hábiles.'
  },
  resume_actions: {
    preview: 'Vista previa',
    download: 'Descargar',
    menu_aria: 'Abrir acciones del currículum',
    preview_modal_title: 'Vista previa del currículum',
    preview_modal_close_aria: 'Cerrar vista previa del currículum',
    preview_modal_fallback: 'Abrir currículum en una nueva pestaña'
  },
  seo: {
    title: 'Lee Palacios | Senior Software Engineer · Rails, Python y LLMs',
    description:
      'Ingeniero de software con más de 7 años en startups de Latinoamérica. Entiendo qué necesita el negocio y lo construyo con Rails, Python, React y LLMs.'
  }
}

export default locale
