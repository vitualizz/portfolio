import type { CustomWiggle as CustomWiggleType } from 'gsap/CustomWiggle'
import type { MotionT1 } from 'src/scripts/motion'

type Gsap = MotionT1['gsap']
type Pt = [number, number]

export type WirePlan = {
  hot: string[] // wires lit in accent
  dim: boolean // the other wires step back while a request is in flight
  ride: string[] // wires a packet rides
  loop: boolean // packets keep riding (streaming) instead of once
  flash: string[] // wires that flash the error token
  shake?: 'router' | 'answer'
}

const to = (keys: string[]) => keys.map((k) => `to:${k}`)
const from = (keys: string[]) => keys.map((k) => `from:${k}`)

// Which wires carry the request in each pipeline state, read from the
// attributes AskAISection writes (data-state, data-mode, each data-n).
export function wirePlan(
  state: string,
  mode: string | undefined,
  agents: Record<string, string>
): WirePlan {
  const keys = Object.keys(agents)
  const lit = keys.filter((k) => agents[k] === 'lit')
  const used = keys.filter((k) => agents[k] === 'used')
  const viaAgents = mode !== 'direct' && lit.length > 0
  const plan: WirePlan = {
    hot: [],
    dim: false,
    ride: [],
    loop: false,
    flash: []
  }
  switch (state) {
    case 'routing':
      return { ...plan, ride: ['in'] }
    case 'routed': {
      const out = viaAgents ? to(lit) : ['direct']
      return { ...plan, hot: out, dim: true, ride: out }
    }
    case 'streaming': {
      const out = viaAgents ? from(lit) : ['direct']
      const hot = viaAgents ? [...to(lit), ...out] : out
      return { ...plan, hot, dim: true, ride: out, loop: true }
    }
    case 'done': {
      const viaUsed = mode !== 'direct' && used.length > 0
      return {
        ...plan,
        hot: viaUsed ? [...to(used), ...from(used)] : ['direct']
      }
    }
    case 'error':
      return { ...plan, flash: ['direct', ...from(keys)], shake: 'answer' }
    case 'crash':
      return { ...plan, flash: ['direct', ...to(keys)], shake: 'router' }
  }
  return plan
}

const PACKET =
  '<g class="pw-packet"><path d="M-16 0 0-2.5v5z" opacity=".45"/><circle r="3"/></g>'

// Ask Lee overlay: curved SVG wires drawn from the real node rects replace the
// CSS segments and taps; packets ride them while a request is in flight. The
// CSS state machine stays the source of every node look and the fallback.
export function startAsk(
  gsap: Gsap,
  CustomWiggle: typeof CustomWiggleType,
  pipe: HTMLElement
): () => void {
  const links = pipe.querySelector<HTMLElement>('.pipe-links')
  const router = pipe.querySelector<HTMLElement>('[data-node="router"]')
  const answer = pipe.querySelector<HTMLElement>('[data-node="answer"]')
  const agents = [...pipe.querySelectorAll<HTMLElement>('[data-agent]')]
  if (!links || !router || !answer) return () => {}
  const names = agents.map((a) => a.dataset.agent ?? '')
  // route order: router → agents, the direct line, agents → answer
  const keys = [...to(names), 'direct', ...from(names)]
  const paths = keys.map((k) => `<path data-wire="${k}"/>`).join('')
  links.insertAdjacentHTML(
    'beforeend',
    `<svg class="pipe-wires"><g class="pw-base">${paths}</g><g class="pw-lit">${paths}</g><g class="pw-packets"></g></svg>`
  )
  const svg = links.lastElementChild as SVGSVGElement
  const [bases, lits] = [0, 1].map(
    (i) => [...svg.children[i].children] as SVGPathElement[]
  )
  const packets = svg.children[2]
  CustomWiggle.create('shake', { wiggles: 5, type: 'easeOut' })

  const d: Record<string, string> = {}
  let across = true
  let size = ''
  const layout = () => {
    const o = links.getBoundingClientRect()
    size = `${o.width}x${o.height}`
    const p = ([x, y]: Pt) =>
      `${Math.round(x - o.left)},${Math.round(y - o.top)}`
    const line = (s: Pt, e: Pt) => `M${p(s)}L${p(e)}`
    // leave S along one axis and bend through the corner K into E
    const elbow = (s: Pt, e: Pt, k: Pt) => `M${p(s)}C${p(k)} ${p(k)} ${p(e)}`
    const R = router.getBoundingClientRect()
    const A = answer.getBoundingClientRect()
    const [rx, ry] = [R.left + R.width / 2, R.top + R.height / 2]
    const [ax, ay] = [A.left + A.width / 2, A.top + A.height / 2]
    across = A.left > R.right
    d.in = across
      ? line([o.left, ry], [R.left, ry])
      : line([rx, o.top], [rx, R.top])
    d.direct = across
      ? line([R.right, ry], [A.left, ay])
      : line([rx, R.bottom], [ax, A.top])
    agents.forEach((el, i) => {
      const r = el.getBoundingClientRect()
      const [x, y] = [r.left + r.width / 2, r.top + r.height / 2]
      const port: Pt = across
        ? [x, y < ry ? r.bottom : r.top]
        : [x < rx ? r.right : r.left, y]
      d[`to:${names[i]}`] = across
        ? elbow([R.right, ry], port, [x, ry])
        : elbow([rx, R.bottom], port, [rx, y])
      d[`from:${names[i]}`] = across
        ? elbow(port, [A.left, ay], [x, ay])
        : elbow(port, [ax, A.top], [ax, y])
    })
    keys.forEach((k, i) => {
      bases[i].setAttribute('d', d[k])
      lits[i].setAttribute('d', d[k])
    })
  }

  let hot = new Set<string>()
  let live: ReturnType<Gsap['timeline']> | undefined
  let visible = false
  let intro = !pipe.classList.contains('is-visible') // wires wait to draw in
  let last = ''

  // force: a resize or the first build, so no entrances, wiggles or one-shots
  const render = (force = false) => {
    const state = pipe.dataset.state ?? 'idle'
    const ns = Object.fromEntries(
      agents.map((a, i) => [names[i], a.dataset.n ?? 'idle'])
    )
    const key = [state, pipe.dataset.mode, pipe.dataset.confidence]
      .concat(Object.values(ns))
      .join()
    if (key === last && !force) return
    last = key
    const plan = wirePlan(state, pipe.dataset.mode, ns)
    const next = new Set(plan.hot)
    live?.kill()
    packets.replaceChildren()
    gsap.killTweensOf([...bases, ...lits, router, answer])
    gsap.set([router, answer], { clearProps: 'transform' })
    intro &&= state === 'idle'
    gsap.set(bases, { drawSVG: intro ? '0% 0%' : '0% 100%' })
    let fresh = 0
    keys.forEach((k, i) => {
      const lit = lits[i]
      const on = next.has(k)
      const t = force ? 0 : 0.3
      gsap.to(bases[i], { opacity: plan.dim && !on ? 0.3 : 1, duration: t })
      lit.style.stroke =
        plan.flash.includes(k) && !force ? 'var(--coral-ink)' : ''
      if (lit.style.stroke)
        gsap.fromTo(
          lit,
          { opacity: 1, drawSVG: '0% 100%' },
          { opacity: 0, duration: 0.8, ease: 'settle' }
        )
      else if (on && !hot.has(k) && !force)
        gsap.fromTo(
          lit,
          { opacity: 1, drawSVG: '0% 0%' },
          {
            drawSVG: '0% 100%',
            duration: 0.5,
            ease: 'route',
            delay: 0.12 * fresh++
          }
        )
      else
        gsap.to(
          lit,
          on
            ? { opacity: 1, drawSVG: '0% 100%', duration: 0 }
            : { opacity: 0, duration: t }
        )
    })
    hot = next

    const tl = (live = gsap.timeline({ paused: !visible }))
    if (plan.loop || !force)
      plan.ride.forEach((k, j) => {
        const count = plan.loop && across ? 3 : 1
        for (let c = 0; c < count; c++) {
          packets.insertAdjacentHTML('beforeend', PACKET)
          const el = packets.lastElementChild as SVGGElement
          gsap.set(el, { svgOrigin: '0 0' }) // rotate about the head
          const at = plan.loop ? j * 0.15 + c * 0.4 : j * 0.12
          const dur = plan.loop ? 1.2 : 0.5
          tl.set(el, { visibility: 'visible' }, at).to(
            el,
            {
              motionPath: { path: d[k], autoRotate: true },
              duration: dur,
              ease: plan.loop ? 'none' : 'route',
              repeat: plan.loop ? -1 : 0
            },
            at
          )
          if (!plan.loop) tl.set(el, { visibility: 'hidden' }, at + dur)
        }
      })
    if (force) return
    if (plan.shake)
      gsap.fromTo(
        plan.shake === 'router' ? router : answer,
        { x: 0 },
        { x: 4, duration: 0.4, ease: 'shake', clearProps: 'transform' }
      )
    if (state === 'done')
      gsap.fromTo(
        answer,
        { scale: 1.04 },
        { scale: 1, duration: 0.5, ease: 'settle', clearProps: 'transform' }
      )
  }

  // Idle intro and hover replay: the wires draw in once (intro), then a light
  // runs router → agents → answer and fades. One-shot, never a loop.
  const sweep = () => {
    if (pipe.dataset.state !== 'idle') return
    gsap.killTweensOf([...bases, ...lits])
    const tl = gsap.timeline({ defaults: { ease: 'route', stagger: 0.08 } })
    if (intro)
      tl.fromTo(
        bases,
        { drawSVG: '0% 0%' },
        { drawSVG: '0% 100%', duration: 0.6 },
        0.3
      )
    intro = false
    tl.fromTo(
      lits,
      { opacity: 1, drawSVG: '0% 0%' },
      { drawSVG: '0% 100%', duration: 0.5 },
      0.5
    ).to(lits, { opacity: 0, duration: 0.4, ease: 'settle' }, 1)
  }

  layout()
  render(true)
  pipe.dataset.motion = 'gsap' // CSS hides the segments this replaces

  // AskAISection keeps writing the attributes; the overlay only follows them.
  const mo = new MutationObserver((records) => {
    const shown =
      pipe.classList.contains('is-visible') &&
      records.some(
        (r) =>
          r.target === pipe &&
          r.attributeName === 'class' &&
          !r.oldValue?.includes('is-visible')
      )
    render()
    if (shown) sweep()
  })
  mo.observe(pipe, {
    subtree: true,
    attributeOldValue: true,
    attributeFilter: [
      'class',
      'data-state',
      'data-mode',
      'data-confidence',
      'data-n'
    ]
  })
  // Packets only move while the pipeline is on screen.
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting
    live?.paused(!visible)
  })
  io.observe(pipe)
  // Paths are not responsive: redraw them (and restart any loop) on resize.
  let raf = 0
  const ro = new ResizeObserver(([e]) => {
    if (`${e.contentRect.width}x${e.contentRect.height}` === size) return
    cancelAnimationFrame(raf)
    raf = requestAnimationFrame(() => {
      layout()
      render(true)
    })
  })
  ro.observe(links)

  return () => {
    mo.disconnect()
    io.disconnect()
    ro.disconnect()
    cancelAnimationFrame(raf)
    live?.kill()
    gsap.killTweensOf([...bases, ...lits, router, answer])
    gsap.set([router, answer], { clearProps: 'transform' })
    svg.remove()
    delete pipe.dataset.motion
  }
}
