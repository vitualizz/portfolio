const EASE_OUT = 'cubic-bezier(0.2, 0.7, 0.3, 1)' // = --ease-out

// One step per character, 28 ms each up to `cap`. Nothing to type (LinkedIn,
// GitHub and Play links show an empty address pill) skips the step.
export function urlTyping(text: string, cap: number) {
  const n = text.length
  return n ? { duration: Math.min(28 * n, cap), easing: `steps(${n})` } : null
}

// Types the address bar's URL; the caret rides its end.
function type(bar: HTMLElement, delay: number, cap: number) {
  const url = bar.querySelector<HTMLElement>('.pj-url')
  const t = url && urlTyping(url.textContent ?? '', cap)
  if (!t) return
  const opts = { ...t, delay, fill: 'backwards' as const }
  url.animate({ clipPath: ['inset(0 100% 0 0)', 'inset(0)'] }, opts)
  bar
    .querySelector('.pj-caret')
    ?.animate(
      { opacity: [1, 1], translate: ['0', `${url.offsetWidth}px`] },
      opts
    )
}

const loadBar = (load: HTMLElement, delay: number) =>
  load.animate(
    [
      { scale: '0 1', opacity: 1 },
      { scale: '1 1', opacity: 1, offset: 0.8 },
      { scale: '1 1', opacity: 0 }
    ],
    { duration: 320, delay, easing: EASE_OUT }
  )

const clamp = (v: number, max: number) => Math.max(0, Math.min(max, v))

// The browser is the stage and its tabs are the project index. Scrolling the
// runway opens the next tab (the URL types, the load bar runs, the page
// paints); a tab (click, ←/→/Home/End) scrolls to its step, so state and
// scroll always agree. CSS owns the mode (@media PINNED in
// ProjectsSection.astro): the runway only has a height there, so a
// ResizeObserver on it follows every switch (reduced motion, a short screen,
// rotation) and this file never queries the media itself. IO + rAF + WAAPI.
export function initProjectStage(root: HTMLElement): () => void {
  const stage = root.querySelector<HTMLElement>('.pj-stage')
  const frame = root.querySelector<HTMLElement>('.pj-frame')
  const strip = root.querySelector<HTMLElement>('.pj-tabs')
  const bar = root.querySelector<HTMLElement>('.pj-bar')
  const url = bar?.querySelector<HTMLElement>('.pj-url')
  const count = bar?.querySelector<HTMLElement>('.pj-count b')
  const load = root.querySelector<HTMLElement>('.pj-load')
  const runway = root.querySelector<HTMLElement>('.pj-runway')
  const tabs = [...root.querySelectorAll<HTMLElement>('[role="tab"]')]
  const panels = [...root.querySelectorAll<HTMLElement>('.pj-panel')]
  if (
    !stage ||
    !frame ||
    !strip ||
    !bar ||
    !url ||
    !count ||
    !load ||
    !runway ||
    !panels.length
  )
    return () => {}
  const n = panels.length
  let pinned = false
  let want = 0 // the selected tab; its panel opens once its shot decodes
  let lock = -1 // a tab's smooth scroll: hold that tab until the scroll lands
  let raf = 0
  let idle = 0
  let build: IntersectionObserver | undefined

  // Inactive captures stay display:none (no download) until warmed
  const warm = (i: number) => {
    const img = panels[i]?.querySelector('img')
    if (!img) return
    panels[i].dataset.warm = ''
    img.loading = 'eager'
  }

  const show = async (i: number) => {
    if (i === want) return
    want = i
    tabs.forEach((t, j) => {
      t.setAttribute('aria-selected', String(j === i))
      t.tabIndex = j === i ? 0 : -1
    })
    strip.style.setProperty('--a', String(i))
    count.textContent = String(i + 1).padStart(2, '0')
    // phones: centre the tab in its strip; scrollIntoView would move the page
    const tab = tabs[i]
    strip.scrollTo({
      left: tab.offsetLeft - (strip.clientWidth - tab.offsetWidth) / 2,
      behavior: 'smooth'
    })
    ;[i, i - 1, i + 1].forEach(warm)
    await panels[i]
      .querySelector('img')
      ?.decode()
      .catch(() => {})
    if (want !== i) return // a newer tab won while this shot decoded
    panels.forEach((p, j) => p.toggleAttribute('data-on', j === i))
    url.textContent = panels[i].dataset.url ?? ''
    if (stage.dataset.build !== 'done') return
    type(bar, 0, 420)
    loadBar(load, 0)
  }

  // 0 when the frame pins, n when it lets go
  const progress = () => {
    const pin = parseFloat(getComputedStyle(stage).top)
    const r = runway.getBoundingClientRect()
    return ((pin + stage.offsetHeight - r.top) * n) / r.height
  }

  const tick = () => {
    raf = 0
    const p = progress()
    const i = clamp(Math.floor(p), n - 1)
    if (lock < 0 || lock === i) {
      lock = -1
      show(i)
    }
    strip.style.setProperty('--p', clamp(p - want, 1).toFixed(3))
  }

  const onScroll = () => {
    raf ||= requestAnimationFrame(tick)
    if (lock < 0) return
    // the tab's smooth scroll ended, or the reader cut it short: let go
    clearTimeout(idle)
    idle = window.setTimeout(() => {
      lock = -1
      tick()
    }, 200)
  }

  // A tab scrolls to its own step; the tabs it passes stay shut on the way
  const go = (k: number) => {
    const top = scrollY + (k + 0.02 - progress()) * (runway.offsetHeight / n)
    show(k)
    if (Math.abs(top - scrollY) < 1) return
    lock = k
    window.scrollTo({ top, behavior: 'smooth' })
  }
  const onClick = (e: MouseEvent) => {
    const tab = (e.target as Element).closest<HTMLElement>('[role="tab"]')
    if (tab) go(tabs.indexOf(tab))
  }
  // WAI-ARIA tabs, automatic activation: ←/→ wrap, Home/End jump
  const onKey = (e: KeyboardEvent) => {
    const at = tabs.indexOf(e.target as HTMLElement)
    const keys: Record<string, number> = {
      ArrowRight: at + 1,
      ArrowLeft: at - 1,
      Home: 0,
      End: n - 1
    }
    const k = keys[e.key]
    if (at < 0 || k === undefined) return
    e.preventDefault()
    const j = (k + n) % n
    go(j)
    tabs[j].focus({ preventScroll: true })
  }

  const roles = (on: boolean) =>
    panels.forEach((p, i) => {
      if (on) p.setAttribute('role', 'tabpanel')
      else p.removeAttribute('role')
      p.setAttribute('aria-labelledby', `pj-${on ? 't' : 'h'}${i}`)
    })

  const enter = () => {
    roles(true)
    window.addEventListener('scroll', onScroll, { passive: true })
    strip.addEventListener('click', onClick)
    strip.addEventListener('keydown', onKey)
    // Build once, when the frame is a third in view: outline → dots → tabs →
    // bar → URL types → load bar → first paint (CSS keyed on data-build)
    if (stage.dataset.build !== 'done') {
      stage.dataset.build = 'pending'
      build = new IntersectionObserver(
        ([e]) => {
          if (e.intersectionRatio < 0.34) return // threshold .35, float slack
          build?.disconnect()
          stage.style.setProperty('--b', '1050ms')
          stage.dataset.build = 'done'
          type(bar, 760, 500)
          loadBar(load, 980)
          ;[want - 1, want + 1].forEach(warm)
          setTimeout(() => stage.style.setProperty('--b', '0ms'), 1900)
        },
        { threshold: 0.35 }
      )
      build.observe(frame)
    }
    tick()
  }

  const leave = () => {
    roles(false)
    window.removeEventListener('scroll', onScroll)
    strip.removeEventListener('click', onClick)
    strip.removeEventListener('keydown', onKey)
    build?.disconnect()
    cancelAnimationFrame(raf)
    clearTimeout(idle)
    raf = 0
    lock = -1
  }

  const mode = new ResizeObserver(() => {
    const on = runway.offsetHeight > 0
    if (on === pinned) return
    pinned = on
    if (on) enter()
    else leave()
  })
  mode.observe(runway)

  return () => {
    mode.disconnect()
    if (pinned) leave()
  }
}
