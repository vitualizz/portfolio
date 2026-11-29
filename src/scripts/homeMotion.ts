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
          // Landed: back to the plain heading (no wrappers, no aria-label).
          onComplete: () => requestAnimationFrame(() => split.revert())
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

// One matchMedia per page: revert() restores every split, style and trigger.
export function startHome({ gsap }: MotionT1): () => void {
  const mm = gsap.matchMedia()
  mm.add(
    { all: 'all', fine: '(pointer: fine)', wide: '(min-width: 821px)' },
    (ctx) => {
      const { fine = false, wide = false } = ctx.conditions ?? {}
      const stopHero = hero(gsap, fine, wide)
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
      }
    }
  )
  return () => mm.revert()
}
