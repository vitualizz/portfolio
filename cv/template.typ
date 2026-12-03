#import "@preview/tiaoma:0.4.0"

#let ink = rgb("#14110d")
#let soft = rgb("#5f5849")
#let hair = rgb("#e4ddcd")
#let accent = rgb("#d4a72c")
#let marker = rgb("#f8e39a")
#let paper = rgb("#fbf8f1")

#let display = "Bricolage Grotesque"
#let mono = "JetBrains Mono"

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

#let ask-card(kicker, question, footer, url) = link(url, box(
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
      text(font: mono, size: 6.6pt, fill: soft, tracking: 0.08em)[#box(baseline: 0.5pt, sparkle)#h(3pt)#kicker],
      text(size: 8.8pt, weight: 500, question),
      text(size: 7.2pt, fill: soft, footer),
    )),
    tiaoma.qrcode(url, width: 19mm, fill: ink),
  ),
))

#let role(company, title, dates, live: false, body) = block(above: 11pt, below: 0pt, breakable: false, {
  [#text(font: display, weight: 700, size: 10.6pt, company)#text(fill: soft)[ — ]#text(weight: 500, fill: soft, title) \ #text(size: 8.4pt, fill: soft)[#dates#if live [#h(4pt)#box(baseline: -1pt, circle(radius: 2pt, fill: accent))]]]
  v(4pt, weak: true)
  body
})

#let skills(..rows) = grid(
  columns: (27mm, 1fr),
  row-gutter: 5pt,
  ..rows.pos().map(((k, v)) => (text(weight: 700, fill: soft, size: 8.6pt, k), v)).flatten(),
)

#let signoff(body) = {
  v(1fr)
  align(right, text(size: 8.6pt, fill: soft)[#emph(body) #h(2pt) #text(font: mono, size: 8pt, features: (calt: 0))[=^..^=]])
}

#let cv(lang: "es", title: "", keywords: (), meta: "", headline: [], ask: (:), summary: [], body) = {
  set document(title: title, author: "Lee Palacios", keywords: keywords, date: none)
  set page(paper: "a4", margin: (x: 16mm, top: 14mm, bottom: 12mm))
  set text(font: "DM Sans 9pt", size: 10pt, fill: ink, lang: lang, hyphenate: false)
  set par(leading: 0.5em, spacing: 0.6em, justify: false)
  set list(marker: text(fill: accent, weight: 700)[–], indent: 1pt, body-indent: 5pt, spacing: 0.5em)

  show heading: set text(font: display)
  show heading.where(level: 1): it => block(above: 7pt, below: 5pt, text(font: "Bricolage Grotesque 96pt", weight: 800, size: 31pt, tracking: -0.025em, it.body))
  show heading.where(level: 2): it => block(above: 14pt, below: 7pt, sticky: true, grid(
    columns: (auto, 1fr),
    column-gutter: 7pt,
    align: horizon,
    [#box(circle(radius: 2.3pt, fill: accent))#h(6pt)#text(weight: 700, size: 11pt, it.body)],
    line(length: 100%, stroke: 0.5pt + hair),
  ))

  grid(
    columns: (1fr, auto),
    align: (left + bottom, right + bottom),
    [
      #text(font: mono, size: 7.2pt, fill: soft, tracking: 0.08em, meta)
      = Lee Palacios
      #text(font: display, weight: 500, size: 13.5pt, headline)
    ],
    ask-card(ask.kicker, ask.question, ask.footer, ask.url),
  )
  v(3pt)
  text(size: 8.6pt, fill: soft)[#link("mailto:vitualizz@gmail.com")[#"vitualizz@gmail.com"] · +51 932 344 598 · #link("https://www.linkedin.com/in/vitualizz")[linkedin.com/in/vitualizz] · #link("https://github.com/vitualizz")[github.com/vitualizz] · #link(ask.home)[vitualizz.vercel.app]]

  signal-rule

  text(size: 10.5pt, summary)

  body
}
