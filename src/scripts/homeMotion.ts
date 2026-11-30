import type { SplitText as SplitTextType } from 'gsap/SplitText'
import { loadPlugin, type MotionT1 } from 'src/scripts/motion'
import { decodeFrame } from 'src/scripts/decode'

type Gsap = MotionT1['gsap']

// On screen or above at init: CSS keeps it, so GSAP never re-animates it.
const reached = (el: Element) =>
  el.getBoundingClientRect().top < window.innerHeight

// Section hand-off: the rail draws (route) → the node lights (light) → the
// number decodes → title lines rise from masks (settle) → the sub fades up.
function handOff(
  gsap: Gsap,
  SplitText: typeof SplitTextType,
  head: HTMLElement,
  k: number
) {
  const q = (s: string) => head.querySelector<HTMLElement>(s)
  const title = q('.s-title')
  const num = q('.s-num')
  const sub = q('.s-sub')
  if (!title || !num) return
  const text = num.textContent ?? ''
  const decode = { p: 0 }
  gsap.set(head, { attr: { 'data-motion': 'gsap' } })
  SplitText.create(title, {
    type: 'lines',
    mask: 'lines',
    linesClass: 'st-line',
    autoSplit: true,
    onRevert: () => (num.textContent = text),
    onSplit: (split) => {
      const tl = gsap
        .timeline({
          defaults: { duration: 0.7 * k, ease: 'settle' },
          scrollTrigger: {
            trigger: head,
            start: 'top 80%',
            once: true,
            fastScrollEnd: true,
            preventOverlaps: 'intro'
          },
          // Landed: back to the plain heading (no wrappers, no aria-label);
          // kill() first, or a later resize re-splits and replays the decode.
          onComplete: () =>
            requestAnimationFrame(() => {
              split.kill()
              split.revert()
            })
        })
        .fromTo(
          q('.signal'),
          { '--draw': 0 },
          { '--draw': 1, duration: 0.8 * k, ease: 'route' }
        )
        .from(
          q('.signal-node'),
          { scale: 0, opacity: 0, duration: 0.5 * k, ease: 'light' },
          '-=0.3'
        )
        .to(
          decode,
          {
            p: 1,
            duration: 0.4 * k,
            ease: 'none',
            onUpdate: () => (num.textContent = decodeFrame(text, decode.p))
          },
          '<'
        )
        .from(split.lines, { yPercent: 120, stagger: 0.08 }, '-=0.2')
      // Projects and Experience heads have no sub line
      if (sub) tl.from(sub, { opacity: 0, y: 16 }, '-=0.45')
      return tl
    }
  })
  // Runs after the context reverts its tweens (the decode lands on p=0 there)
  return () => (num.textContent = text)
}

function hero(gsap: Gsap, fine: boolean, wide: boolean) {
  const root = document.getElementById('top')
  const copy = root?.querySelector<HTMLElement>('.hero-copy')
  const figure = root?.querySelector<HTMLElement>('.hero-figure')
  const btn = root?.querySelector<HTMLElement>('.hero-ask-btn')
  if (!root || !copy || !figure || !btn) return

  // Scroll-out: headline and figure drift up, the figure eases back a touch.
  if (wide)
    gsap
      .timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.5
        }
      })
      .to(copy, { yPercent: -8 }, 0)
      .to(figure, { yPercent: -14, scale: 0.96 }, 0)
  if (!fine) return

  // Character parallax, ±10px around the hero centre.
  const fx = gsap.quickTo(figure, 'x', { duration: 0.6, ease: 'power3' })
  const fy = gsap.quickTo(figure, 'y', { duration: 0.6, ease: 'power3' })
  const parallax = (e: PointerEvent) => {
    const r = root.getBoundingClientRect()
    fx(((e.clientX - r.left) / r.width - 0.5) * 20)
    fy(((e.clientY - r.top) / r.height - 0.5) * 20)
  }
  const rest = () => {
    fx(0)
    fy(0)
  }

  // Magnetic submit, ±6px. Fresh quickTos per hover, so the elastic release
  // never fights a cached tween.
  const clamp = gsap.utils.clamp(-6, 6)
  let mx: ReturnType<Gsap['quickTo']> | null = null
  let my: ReturnType<Gsap['quickTo']> | null = null
  const attract = (e: PointerEvent) => {
    if (!mx || !my) {
      gsap.killTweensOf(btn)
      mx = gsap.quickTo(btn, 'x', { duration: 0.4, ease: 'power3' })
      my = gsap.quickTo(btn, 'y', { duration: 0.4, ease: 'power3' })
    }
    const r = btn.getBoundingClientRect()
    mx(clamp((e.clientX - r.left - r.width / 2) * 0.3))
    my(clamp((e.clientY - r.top - r.height / 2) * 0.3))
  }
  const release = () => {
    gsap.killTweensOf(btn)
    mx = my = null
    gsap.to(btn, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1,0.4)' })
  }

  root.addEventListener('pointermove', parallax)
  root.addEventListener('pointerleave', rest)
  btn.addEventListener('pointermove', attract)
  btn.addEventListener('pointerleave', release)
  return () => {
    root.removeEventListener('pointermove', parallax)
    root.removeEventListener('pointerleave', rest)
    btn.removeEventListener('pointermove', attract)
    btn.removeEventListener('pointerleave', release)
    gsap.killTweensOf(btn)
    gsap.set(btn, { clearProps: 'transform' })
  }
}

// Projects: rows below the fold draw in by batch (hairline → number decodes →
// title rises → the rest settles); a rail beside the list scrubs with it. The
// sticky browser is GSAP-free (src/scripts/projectStage.ts).
function projects({ gsap, ScrollTrigger }: MotionT1) {
  const index = document.querySelector<HTMLElement>('.pj-index')
  if (!index) return
  const rows = gsap.utils.toArray<HTMLElement>('.pj-row', index)
  const nums = rows.map((r) => r.querySelector<HTMLElement>('.pj-num span')!)
  const texts = nums.map((n) => n.textContent ?? '')

  gsap.fromTo(
    index.querySelector('.pj-rail'),
    { '--p': 0 },
    {
      '--p': 1,
      ease: 'none',
      scrollTrigger: {
        trigger: index,
        start: 'top center',
        end: 'bottom center',
        scrub: 0.6
      }
    }
  )

  const late = rows.filter((r) => !reached(r))
  const intros = new Map<Element, ReturnType<Gsap['timeline']>>()
  gsap.set(late, { attr: { 'data-motion': 'gsap' } })
  late.forEach((row) => {
    const i = rows.indexOf(row)
    const decode = { p: 0 }
    const q = (s: string) => row.querySelectorAll(s)
    intros.set(
      row,
      gsap
        .timeline({ paused: true, defaults: { duration: 0.6, ease: 'settle' } })
        .fromTo(q('.signal'), { '--draw': 0 }, { '--draw': 1, ease: 'route' })
        .to(
          decode,
          {
            p: 1,
            duration: 0.4,
            ease: 'none',
            onUpdate: () =>
              (nums[i].textContent = decodeFrame(texts[i], decode.p))
          },
          '-=0.3'
        )
        .fromTo(q('.pj-title span'), { yPercent: 110 }, { yPercent: 0 }, '<')
        .fromTo(
          q('.pj-mini'),
          { clipPath: 'inset(0% 0% 100% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)' },
          '<'
        )
        // opacity, not autoAlpha: rows not yet in stay keyboard-focusable
        .fromTo(
          q('.pj-fade'),
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, stagger: 0.05 },
          '-=0.4'
        )
    )
  })
  ScrollTrigger.batch(late, {
    start: 'top 85%',
    once: true,
    onEnter: (batch) =>
      batch.forEach((row, i) =>
        intros
          .get(row)
          ?.delay(i * 0.06)
          .restart(true)
      )
  })
  return () => nums.forEach((n, i) => (n.textContent = texts[i]))
}

// Experience: one spine scrubbed down the rows (route); each node lights as
// the spine reaches its row (light) and the row settles in from the left.
function experience({ gsap, ScrollTrigger }: MotionT1) {
  const list = document.querySelector<HTMLElement>('.xp-list')
  if (!list || reached(list)) return
  const rows = gsap.utils.toArray<HTMLElement>('.xp-row', list)
  gsap.set(rows, { attr: { 'data-motion': 'gsap' } })
  const spine = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: list,
      start: 'top 75%',
      end: 'bottom 75%',
      scrub: 0.6
    }
  })
  rows.forEach((row) => {
    // segment time ∝ row height, so the front sits on the 75% line
    spine.fromTo(
      row,
      { '--seg': 0 },
      { '--seg': 1, duration: row.offsetHeight }
    )
    const lit = gsap.fromTo(
      row.querySelector('.xp-node'),
      { scale: 0.4, opacity: 0.3 },
      { scale: 1, opacity: 1, duration: 0.4, ease: 'light', paused: true }
    )
    const settle = gsap.fromTo(
      row.querySelectorAll('.xp-when, .xp-main'),
      { x: -16, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.5, ease: 'settle', paused: true }
    )
    ScrollTrigger.create({
      trigger: row,
      start: 'top 75%',
      onEnter: () => {
        lit.play()
        settle.play()
      },
      onLeaveBack: () => lit.reverse()
    })
  })
}

// About: the rail builds once (route); each node lights as the front reaches
// it (light), its mark decodes and the stop settles.
function about({ gsap }: MotionT1) {
  const line = document.querySelector<HTMLElement>('.ab-line')
  if (!line || reached(line)) return
  const stops = gsap.utils.toArray<HTMLElement>('.ab-stop', line)
  const marks = stops.map((s) => s.querySelector<HTMLElement>('.ab-mark span')!)
  const texts = marks.map((m) => m.textContent ?? '')
  gsap.set([line, ...stops], { attr: { 'data-motion': 'gsap' } })
  const draw = 1.1
  const tl = gsap
    .timeline({
      defaults: { duration: 0.6, ease: 'settle' },
      scrollTrigger: {
        trigger: line,
        start: 'top 72%',
        once: true,
        fastScrollEnd: true
      }
    })
    .fromTo(
      line.querySelector('.ab-rail'),
      { '--draw': 0 },
      { '--draw': 1, duration: draw, ease: 'none' }
    )
  stops.forEach((stop, i) => {
    const at = draw * (stop.offsetLeft / line.offsetWidth)
    const d = { p: 0 }
    tl.from(
      stop.querySelector('.ab-node'),
      { scale: 0, duration: 0.4, ease: 'light' },
      at
    )
      .from(marks[i], { yPercent: 105 }, at)
      .to(
        d,
        {
          p: 1,
          duration: 0.35,
          ease: 'none',
          onUpdate: () => (marks[i].textContent = decodeFrame(texts[i], d.p))
        },
        at
      )
      .from(
        stop.querySelectorAll('.ab-tag, .ab-txt'),
        { opacity: 0, y: 12, stagger: 0.06 },
        at + 0.1
      )
  })
  tl.from(
    line.querySelectorAll('.ab-c'),
    {
      opacity: 0,
      x: (i) => (i % 2 ? 10 : -10),
      y: (i) => (i < 2 ? -10 : 10),
      duration: 0.5
    },
    draw
  )
  return () => marks.forEach((m, i) => (m.textContent = texts[i]))
}

// Navbar: a hovered label decodes back to itself (fine pointer). The labels
// are mono, so the width never moves.
function navDecode(gsap: Gsap) {
  const stops = gsap.utils.toArray<HTMLElement>('.nav-links a').map((a) => {
    const label = a.querySelector<HTMLElement>('[data-label]')
    if (!label) return () => {}
    const text = label.textContent ?? ''
    const d = { p: 1 }
    const run = () =>
      gsap.fromTo(
        d,
        { p: 0 },
        {
          p: 1,
          duration: 0.35,
          ease: 'none',
          overwrite: true,
          onUpdate: () => (label.textContent = decodeFrame(text, d.p))
        }
      )
    a.addEventListener('pointerenter', run)
    return () => {
      a.removeEventListener('pointerenter', run)
      gsap.killTweensOf(d)
      label.textContent = text
    }
  })
  return () => stops.forEach((stop) => stop())
}

// One matchMedia per page: revert() restores every split, style and trigger.
export function startHome(m: MotionT1): () => void {
  const { gsap } = m
  const mm = gsap.matchMedia()
  mm.add(
    {
      all: 'all',
      fine: '(pointer: fine)',
      wide: '(min-width: 821px)',
      spine: '(min-width: 641px)',
      // About's rail is horizontal from 900px (AboutMeSection.astro)
      rail: '(min-width: 900px)'
    },
    (ctx) => {
      const {
        fine = false,
        wide = false,
        spine = false,
        rail = false
      } = ctx.conditions ?? {}
      const stopHero = hero(gsap, fine, wide)
      const stopNav = fine ? navDecode(gsap) : undefined
      const stopProjects = projects(m)
      const stopAbout = rail ? about(m) : undefined
      if (spine) experience(m)
      // T2: SplitText arrives as a head approaches; mobile runs ~30% shorter.
      const near = new IntersectionObserver(
        (entries) =>
          entries.forEach(({ isIntersecting, target }) => {
            if (!isIntersecting) return
            near.unobserve(target)
            Promise.all([loadPlugin('SplitText'), document.fonts.ready]).then(
              ([SplitText]) => {
                if (ctx.isReverted || !SplitText || reached(target)) return
                const k = wide ? 1 : 0.7
                ctx.add(() =>
                  handOff(gsap, SplitText, target as HTMLElement, k)
                )
              }
            )
          }),
        { rootMargin: '150% 0px' }
      )
      document
        .querySelectorAll('.s-head')
        .forEach((head) => reached(head) || near.observe(head))
      // T2: the Ask Lee wire overlay and its plugins arrive as it approaches.
      const pipe = document.querySelector<HTMLElement>('[data-pipe]')
      let stopAsk: (() => void) | undefined
      const nearAsk = new IntersectionObserver(
        ([entry]) => {
          if (!entry?.isIntersecting) return
          nearAsk.disconnect()
          Promise.all([
            import('src/scripts/askMotion'),
            loadPlugin('DrawSVG'),
            loadPlugin('MotionPath'),
            loadPlugin('CustomWiggle')
          ]).then(([ask, draw, path, CustomWiggle]) => {
            if (ctx.isReverted || !pipe || !draw || !path || !CustomWiggle)
              return
            stopAsk = ask.startAsk(gsap, CustomWiggle, pipe)
          })
        },
        { rootMargin: '150% 0px' }
      )
      if (pipe) nearAsk.observe(pipe)
      return () => {
        near.disconnect()
        nearAsk.disconnect()
        stopAsk?.()
        stopHero?.()
        stopNav?.()
        stopProjects?.()
        stopAbout?.()
      }
    }
  )
  return () => mm.revert()
}
