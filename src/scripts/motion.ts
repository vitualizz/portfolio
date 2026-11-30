import type { gsap as GsapType } from 'gsap'
import type { ScrollTrigger as ScrollTriggerType } from 'gsap/ScrollTrigger'
import type { CustomEase as CustomEaseType } from 'gsap/CustomEase'

export type MotionT1 = {
  gsap: typeof GsapType
  ScrollTrigger: typeof ScrollTriggerType
  CustomEase: typeof CustomEaseType
}

export const motionAllowed = () =>
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const INTENT_EVENTS = [
  'pointermove',
  'pointerdown',
  'wheel',
  'touchstart',
  'keydown',
  'scroll'
]

// Runs `cb` once, on the first passive intent signal; the returned function
// cancels. Never a click handler, so evaluating GSAP never lands on INP.
export function onFirstInteraction(
  cb: () => void,
  target: EventTarget = window
): () => void {
  const waiting = new AbortController()
  const fire = () => {
    waiting.abort()
    cb()
  }
  INTENT_EVENTS.forEach((type) =>
    target.addEventListener(type, fire, {
      once: true,
      passive: true,
      signal: waiting.signal
    })
  )
  return () => waiting.abort()
}

// Framer's default spring (stiffness 400, damping 30): ~2.8% overshoot.
const SPRING =
  'M0,0 L0.042,0.0595 L0.083,0.1955 L0.125,0.3599 L0.167,0.5225 L0.208,0.6663 L0.250,0.7840 L0.292,0.8740 L0.333,0.9386 L0.375,0.9818 L0.417,1.0083 L0.458,1.0223 L0.500,1.0278 L0.542,1.0279 L0.583,1.0249 L0.625,1.0205 L0.667,1.0158 L0.708,1.0114 L0.750,1.0077 L0.792,1.0048 L0.833,1.0026 L0.875,1.0011 L0.917,1.0001 L0.958,0.9995 L1.000,1.0000'

let t1: Promise<MotionT1> | null = null

// T1: gsap + ScrollTrigger + CustomEase and the brand eases, fetched once.
export function loadMotionT1(): Promise<MotionT1 | null> {
  if (!motionAllowed()) return Promise.resolve(null)
  t1 ??= Promise.all([
    import('gsap'),
    import('gsap/ScrollTrigger'),
    import('gsap/CustomEase')
  ]).then(([{ gsap }, { ScrollTrigger }, { CustomEase }]) => {
    gsap.registerPlugin(ScrollTrigger, CustomEase)
    ScrollTrigger.config({ ignoreMobileResize: true })
    CustomEase.create('route', '0.65,0,0.35,1') // = --ease-in-out
    CustomEase.create('light', SPRING) // = --spring
    CustomEase.create('settle', '0.2,0.7,0.3,1') // = --ease-out
    return { gsap, ScrollTrigger, CustomEase }
  })
  return t1
}

// T2: one cached import per plugin, registered on first use.
const PLUGINS = {
  SplitText: () => import('gsap/SplitText').then((m) => m.SplitText),
  Flip: () => import('gsap/Flip').then((m) => m.Flip),
  DrawSVG: () => import('gsap/DrawSVGPlugin').then((m) => m.DrawSVGPlugin),
  MotionPath: () =>
    import('gsap/MotionPathPlugin').then((m) => m.MotionPathPlugin),
  // needs CustomEase: load T1 first
  CustomWiggle: () => import('gsap/CustomWiggle').then((m) => m.CustomWiggle)
}
type Plugins = typeof PLUGINS
export type PluginName = keyof Plugins
type Plugin<K extends PluginName> = Awaited<ReturnType<Plugins[K]>>

const plugins: Partial<Record<PluginName, Promise<unknown>>> = {}

export function loadPlugin<K extends PluginName>(
  name: K
): Promise<Plugin<K> | null> {
  if (!motionAllowed()) return Promise.resolve(null)
  plugins[name] ??= Promise.all([import('gsap'), PLUGINS[name]()]).then(
    ([{ gsap }, plugin]) => {
      gsap.registerPlugin(plugin)
      return plugin
    }
  )
  return plugins[name] as Promise<Plugin<K>>
}

// gsap core + Flip only: pages that just re-layout never fetch ScrollTrigger.
export function loadFlip() {
  if (!motionAllowed()) return Promise.resolve(null)
  return Promise.all([import('gsap'), loadPlugin('Flip')]).then(
    ([{ gsap }, Flip]) => (Flip ? { gsap, Flip } : null)
  )
}

export function whenIdle(fn: () => void) {
  if ('requestIdleCallback' in window)
    (
      window as Window & { requestIdleCallback: (cb: () => void) => void }
    ).requestIdleCallback(fn)
  else setTimeout(fn, 200)
}
