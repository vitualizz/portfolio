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
    onSplit: (split) =>
      gsap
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
        .from(q('.s-sub'), { opacity: 0, y: 16 }, '-=0.45')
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
// title rises → the rest settles). A fine pointer gets a floating preview that
// trails the pointer, tilts with its speed and clip-swaps between shots.
function projects({ gsap, ScrollTrigger }: MotionT1, hover: boolean) {
  const index = document.querySelector<HTMLElement>('.pj-index')
  const pv = index?.querySelector<HTMLElement>('.pj-preview')
  if (!index || !pv) return
  const rows = gsap.utils.toArray<HTMLElement>('.pj-row', index)
  const nums = rows.map((r) => r.querySelector<HTMLElement>('.pj-num span')!)
  const texts = nums.map((n) => n.textContent ?? '')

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
          q('.pj-thumb'),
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
  const restore = () => nums.forEach((n, i) => (n.textContent = texts[i]))
  if (!hover) return restore

  const shots = gsap.utils.toArray<HTMLElement>('.pj-shot', pv)
  const xTo = gsap.quickTo(pv, 'x', { duration: 0.6, ease: 'power3' })
  const yTo = gsap.quickTo(pv, 'y', { duration: 0.6, ease: 'power3' })
  const tilt = gsap.quickTo(pv, 'rotation', { duration: 0.5, ease: 'power3' })
  const still = gsap.delayedCall(0.12, () => tilt(0)).pause()
  const clamp = gsap.utils.clamp(-12, 12)
  gsap.set(pv, { scale: 0.92 })
  let cur: Element | null = null
  let lastX = 0
  let top = 0
  let warm = false

  const swap = (row: HTMLElement) => {
    cur = row
    const shot = shots[(top ^= 1)]
    shot.style.backgroundImage = `url(${row.dataset.preview})`
    pv.append(shot) // the newest shot paints on top
    gsap.fromTo(
      shot,
      { clipPath: 'inset(100% 0% 0% 0%)' },
      { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.4, ease: 'light' }
    )
    gsap.fromTo(
      nums[rows.indexOf(row)],
      { yPercent: 100 },
      { yPercent: 0, duration: 0.45, ease: 'settle' }
    )
  }
  const hide = () => {
    if (!cur) return
    cur = null
    gsap.to(pv, { autoAlpha: 0, scale: 0.92, duration: 0.2, ease: 'settle' })
  }
  const track = (e: PointerEvent) => {
    const row = (e.target as Element).closest<HTMLElement>('.pj-row')
    if (e.pointerType === 'touch' || !row?.dataset.preview) return hide()
    const r = index.getBoundingClientRect()
    const x = e.clientX - r.left
    const y = e.clientY - r.top
    if (!cur) {
      if (!warm) {
        warm = true
        rows.forEach((el) => (new Image().src = el.dataset.preview ?? ''))
      }
      xTo(x, x)
      yTo(y, y)
      lastX = e.clientX
      gsap.to(pv, { autoAlpha: 1, scale: 1, duration: 0.35, ease: 'light' })
    }
    xTo(x)
    yTo(y)
    tilt(clamp((e.clientX - lastX) * 0.35))
    lastX = e.clientX
    still.restart(true)
    if (row !== cur) swap(row)
  }

  index.addEventListener('pointermove', track)
  index.addEventListener('pointerleave', hide)
  window.addEventListener('scroll', hide, { passive: true })
  return () => {
    index.removeEventListener('pointermove', track)
    index.removeEventListener('pointerleave', hide)
    window.removeEventListener('scroll', hide)
    const moved = [pv, ...shots, ...nums]
    gsap.killTweensOf(moved)
    gsap.set(moved, { clearProps: 'all' })
    restore()
  }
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
      spine: '(min-width: 641px)'
    },
    (ctx) => {
      const { fine = false, wide = false, spine = false } = ctx.conditions ?? {}
      const stopHero = hero(gsap, fine, wide)
      const stopNav = fine ? navDecode(gsap) : undefined
      const stopProjects = projects(m, fine && wide)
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
      return () => {
        near.disconnect()
        stopHero?.()
        stopNav?.()
        stopProjects?.()
      }
    }
  )
  return () => mm.revert()
}
