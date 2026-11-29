import type { LanguageLocale } from 'src/types/I18n.types'

const locale: LanguageLocale = {
  nav: {
    presentation: 'Presentation',
    about_me: 'About me',
    ai: 'Ask Lee',
    projects: 'Projects',
    xp: 'Experience',
    contact_me: 'Contact',
    blog: 'Blog',
    resume_label: 'Resume',
    switch_language: 'Switch language',
    language_option: 'Switch to {language}',
    toggle_theme: 'Toggle theme',
    menu: 'Menu',
    open_menu: 'Open menu',
    close_menu: 'Close menu',
    main_navigation: 'Main navigation',
    mobile_navigation: 'Mobile navigation'
  },
  home: {
    about_title: 'Coding since I was 12.',
    ai_title: 'My AI answers for me.',
    ai_subtitle: 'It answers from my CV and my blog.',
    projects_title: "Products I helped<br/><span class='hl'>ship.</span>",
    xp_title: "Where I've<br/><span class='hl'>worked.</span>",
    xp_present: 'Present',
    blog_title: 'What I write',
    blog_subtitle: "Notes on what I'm learning.",
    contact_title: "Write to me.<br/>I'll answer, not my AI.",
    contact_subtitle:
      "If your team needs a senior web and backend dev, tell me what you're building.",
    paused_label: 'paused',
    footer_location_line: 'Lima, UTC−5. Spanish and English.',
    quote_text:
      'Writing code is the easy part. The hard part is your team still understanding it on Monday.',
    stack_legend_core: 'Core',
    stack_legend_strong: 'Solid',
    stack_legend_learn: 'Learning',
    build_title: 'The real log',
    build_subtitle:
      'As it happened, from idea to PR. It types out as you scroll, and each step carries the decision I made or the one I delegated.',
    build_step: 'Step {n}/{total}',
    build_decides: 'Lee decides:',
    build_summary: 'Idea to PR in {h} h · {n} commits',
    build_lighthouse: 'Lighthouse mobile: {a} → {b}',
    build_pr_cta: 'See the PR on GitHub',
    build_contact_cta: "Want this pace on your team? Let's talk",
    build_new_tab: '(opens in a new tab)'
  },
  presentation: {
    headline: "Web developer,<br/><span class='hl'>building with AI.</span>",
    profession: 'Senior Fullstack Engineer',
    description:
      "<span class='hl'>7+ years</span> building web apps for LatAm startups, mostly with Rails and React.",
    ask_label: 'Ask my AI',
    ask_placeholder: 'Ask my AI about me',
    ask_submit: 'Ask',
    figure_alt: 'Illustration of Lee Palacios with his three cats'
  },
  about_me: {
    biography: [
      "I started coding at <span class='hl-soft'>12</span> because I wanted to sell origami online. My first HTML was a product page. By <span class='hl-soft'>15 I was getting paid</span> to write software, before I knew it was a job.",
      "Then came several LatAm startups, where I went from <strong class='text-ink'>developer</strong> to <strong class='text-ink'>Tech Lead</strong> and then <strong class='text-ink'>Senior IC</strong>. I built an influencer campaign system from scratch and cleaned up stacks a team had inherited with no docs.",
      "Today I'm a <strong class='text-ink'>Senior Fullstack Engineer</strong>. I take the whole feature, from schema to UI, and don't pass the ball to another team. This past year I added <span class='hl'>agents and LLMs</span>, when the feature calls for it.",
      'My whole stack is in the terminal. The rest of the story is in my CV.'
    ],
    mini_note:
      "PS: my three cats review every PR before any human does. They haven't approved a rebase --force yet.",
    stack_footer:
      "→ I'd rather <b>know one tool deeply</b> than collect 20 logos on a resume."
  },
  terminal: {
    placeholder: 'type a command, for example: help',
    help: 'commands: help, ls, cat <file>, cd <dir>, whoami, ask <question>, meow, clear',
    not_found: 'command not found: {cmd}. Type help.',
    no_file: 'no such file: {file}. Try ls.',
    whoami:
      'lee · Senior Fullstack Engineer · 7+ years, 20+ projects in production, 3 cats · Lima',
    cd_done: 'now in ~/stack/{dir}',
    cd_missing: 'no such directory: {dir}. Try ls stack.',
    ask_sent: 'question sent to Lee AI. Scrolling to the answer.',
    ask_empty: 'usage: ask <your question>',
    meow: 'meow. some cats got loose.',
    contact_lines: [
      'github:   https://github.com/vitualizz',
      'linkedin: https://linkedin.com/in/vitualizz',
      'form: type "contact" or scroll to the end of the page'
    ],
    open_done: 'opening {name} in a new tab',
    open_missing: 'project not found: {name}. Try cat projects.txt',
    theme_done: 'theme: {theme}',
    accent_done: 'accent: {accent}',
    accent_missing: 'available accents: yellow, coral, mint, violet',
    welcome: 'type help or press Tab to autocomplete'
  },
  palette: {
    hint: 'Press ⌘K',
    title: 'Command palette',
    placeholder: 'Type a command or a question for the AI…',
    group_go: 'Go to',
    group_do: 'Actions',
    group_ask: 'Ask Lee AI',
    ask_prefix: 'Ask:',
    empty: 'No commands. Press Enter to ask the AI.',
    go_about: 'About me',
    go_ai: 'Ask Lee',
    go_projects: 'Projects',
    go_xp: 'Experience',
    go_blog: 'Blog',
    go_contact: 'Contact',
    toggle_theme: 'Toggle light / dark theme',
    accent_yellow: 'Yellow accent',
    accent_coral: 'Coral accent',
    accent_mint: 'Mint accent',
    accent_violet: 'Violet accent',
    switch_lang: 'Cambiar a español',
    download_cv: 'Download resume',
    open_github: 'Open GitHub',
    open_linkedin: 'Open LinkedIn',
    meow: 'Release the cats'
  },
  projects: {
    ask_about: 'Ask Lee AI',
    ask_about_sr: ' about {title}',
    ask_about_question:
      'Tell me about {title}: what problem it solved, what Lee did and with which stack.',
    view_site: 'View site',
    view_code: 'View code',
    view_linkedin: 'View on LinkedIn',
    view_store: 'View on Google Play',
    new_tab: '(opens in a new tab)',
    index_label: 'Project index',
    shot_alt: 'Screenshot of {title}'
  },
  footer: {
    thanks: 'Made with love by @vitualizz'
  },
  blog: {
    title: 'Latest Posts',
    read_article: 'Read article',
    back_to_blog: '← Back to blog',
    min_read: 'min read',
    see_all: 'See all posts',
    index_title: 'Notes from the trenches',
    index_subtitle:
      "What I'm learning building backends, agents, and SaaS in production. No hype, no '10 reasons why...' — just code, decisions, and sometimes three cats giving their take.",
    filter_label: 'Filter',
    filter_all: 'All',
    filter_search_placeholder: 'Search posts...',
    featured_label: 'Latest',
    closer_title: 'Want to get new posts before anyone else?',
    closer_text:
      'No newsletter yet — but you can follow me on GitHub or LinkedIn. If something resonated, write to me. I reply to everything.',
    closer_github: 'Follow on GitHub',
    closer_contact: 'Write to me',
    mascot_text: 'end of list — check back soon, the cats write too',
    empty_title: 'No posts match',
    empty_text:
      'Try another tag or clear the search. Even cats get confused sometimes.',
    follow_label: 'Stay connected',
    follow_title: 'Want to keep in touch?',
    follow_body:
      'If you enjoyed this post, the best way to follow my work is GitHub and LinkedIn — I publish there first.',
    follow_github: 'Follow on GitHub',
    follow_linkedin: 'Connect on LinkedIn',
    post_nav_prev: '← Previous',
    post_nav_next: 'Next →',
    more_posts_title: 'Other things I wrote',
    share_prompt: 'Was this helpful?',
    share_cta: 'Share',
    contact_cta: 'Contact',
    toc_title: 'In this post',
    ai_title: 'Ask Lee AI about this post',
    ai_intro:
      'An assistant that read this post and answers as if it were me. Ask technical questions or request a summary.',
    ai_placeholder: 'Ask about the post…',
    ai_send: 'Send',
    ai_user: 'YOU',
    ai_error: 'Something broke. Try again.',
    ai_empty: 'I could not generate an answer.',
    ai_open: 'Ask the AI',
    ai_close: 'Close',
    ai_ask_selection: 'Ask about this',
    ai_selection_prompt: 'Explain this part of the post: "{text}"',
    ai_suggestions: [
      'Summarize the post in 3 lines',
      'What is the most important point?',
      'How do I apply this in production?'
    ],
    author_line: 'Senior Fullstack Engineer and AI Builder. Lima.'
  },
  ai: {
    greeting:
      'Ask me anything about my work. <b class="hl">Postgres</b> and <b class="hl">AI agents</b> are good places to start.',
    hint: 'Tap a topic above or type your own.',
    input_placeholder: 'Type your question…',
    send_aria: 'Send',
    thinking: 'thinking...',
    error_fallback: 'I could not process your question. Please try again.',
    crash_fallback:
      'Oops, something failed. Message me directly through the contact form.',
    user_avatar: 'YOU',
    consulting: 'consulting',
    sources_label: 'Sources',
    agent_experience: 'experience',
    agent_projects: 'projects',
    agent_skills: 'stack',
    agent_blog: 'blog',
    pipe_caption: 'A router reads your question and picks which agents to ask.',
    pipe_router: 'router',
    pipe_answer: 'answer',
    pipe_retrieve: 'retrieve',
    pipe_direct: 'direct',
    pipe_not_used: 'not used',
    pipe_consulted: 'consulted',
    pipe_no_data: 'no data',
    pipe_conf_high: 'high confidence',
    pipe_conf_low: 'low confidence',
    pipe_error: 'error',
    pipe_build_link: 'How I built it →',
    noscript: 'Lee AI needs JavaScript to answer.',
    disclaimer: 'It can get things wrong. If it matters,',
    disclaimer_link: 'write to me.',
    tabs: {
      backend: 'What was your hardest backend project?',
      ai_builder: 'How do you use LLMs and agents in your projects?',
      postgres: 'I have a slow Postgres query. Where do you start?',
      culture: 'What kind of team do you work best in?'
    },
    tab_labels: {
      backend: 'Backend',
      ai_builder: 'AI',
      postgres: 'Postgres',
      culture: 'Team'
    }
  },
  contact_modal: {
    close_aria: 'Close',
    title: 'Tell me about your project',
    subtitle:
      'I reply within 24 business hours. For urgent topics, ping me on LinkedIn too.',
    name_label: 'Your name',
    name_placeholder: 'e.g. Ana Perez',
    email_label: 'Email',
    email_placeholder: 'you@email.com',
    message_label: 'Message',
    message_placeholder: 'Tell me what you need, current stack, timeline...',
    submit: 'Send message',
    submitting: 'Sending...',
    submit_error: 'Error — try again',
    success_title: 'Message sent!',
    success_text: 'I will reply within 24 business hours.'
  },
  resume_actions: {
    preview: 'Preview',
    download: 'Download',
    menu_aria: 'Open resume actions',
    preview_modal_title: 'Resume preview',
    preview_modal_close_aria: 'Close resume preview',
    preview_modal_fallback: 'Open resume in a new tab'
  },
  seo: {
    title: 'Lee Palacios | Senior Fullstack Engineer · JS, Ruby & AI',
    description:
      '7+ years shipping product at LatAm startups. Specialized in backend, architecture, and AI agents for teams that need speed without quality tradeoffs.',
    image: '/img/seo/og-image.png',
    url: 'https://vitualizz.vercel.app/en'
  }
}

export default locale
