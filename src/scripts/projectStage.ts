import { motionAllowed } from 'src/scripts/motion'

const EASE_OUT = 'cubic-bezier(0.2, 0.7, 0.3, 1)' // = --ease-out

// One step per character, 28 ms each up to `cap`. Nothing to type (LinkedIn,
// GitHub and Play links show an empty address pill) skips the step.
export function urlTyping(text: string, cap: number) {
  const n = text.length
  return n ? { duration: Math.min(28 * n, cap), easing: `steps(${n})` } : null
}

function type(pane: HTMLElement, delay: number, cap: number) {
  const url = pane.querySelector<HTMLElement>('.pj-url')
  const t = url && urlTyping(url.textContent ?? '', cap)
  if (!t) return
  const opts = { ...t, delay, fill: 'backwards' as const }
  url.animate({ clipPath: ['inset(0 100% 0 0)', 'inset(0)'] }, opts)
  pane
    .querySelector('.pj-caret')
    ?.animate(
      { opacity: [1, 1], translate: ['0', `${url.offsetWidth}px`] },
      opts
    )
}

// The sticky browser beside the project list. It builds once when it comes
// into view (CSS transitions keyed on data-build), then follows the row that
// crosses the viewport centre, or the row that holds keyboard focus. IO + CSS
// + WAAPI only, so it works before GSAP loads.
export function initProjectStage(index: HTMLElement): () => void {
  const stage = index.querySelector<HTMLElement>('.pj-stage')
  const load = stage?.querySelector<HTMLElement>('.pj-load')
  const rows = [...index.querySelectorAll<HTMLElement>('.pj-row')]
  const panes = [...index.querySelectorAll<HTMLElement>('.pj-pane')]
  if (!stage || !load || !panes.length) return () => {}
  const wide = window.matchMedia('(min-width: 1024px)')
  const moving = motionAllowed()
  let cur = 0
  let want = 0

  const warm = (i: number) => {
    const img = panes[i]?.querySelector('img')
    if (img) img.loading = 'eager'
  }

  const show = async (i: number) => {
    want = i
    rows.forEach((r, j) => r.toggleAttribute('data-active', j === i))
    // the stage is display:none below 1024px: never fetch its shots there
    if (i === cur || !wide.matches) return
    ;[i, i - 1, i + 1].forEach(warm)
    const pane = panes[i]
    const old = panes[cur]
    await pane
      .querySelector('img')
      ?.decode()
      .catch(() => {})
    if (want !== i) return // a newer row won while this shot decoded
    panes.forEach((p) => {
      if (p !== pane && p !== old) delete p.dataset.on
    })
    old.dataset.on = 'prev' // stays underneath until the new pane is in
    pane.dataset.on = 'active'
    cur = i
    if (!moving || stage.dataset.build !== 'done') {
      delete old.dataset.on
      return
    }
    pane.querySelector('.pj-tab')?.animate({ opacity: [0, 1] }, 200)
    type(pane, 0, 250)
    load.animate(
      [
        { scale: '0 1', opacity: 1 },
        { scale: '1 1', opacity: 1, offset: 0.8 },
        { scale: '1 1', opacity: 0 }
      ],
      300
    )
    await pane
      .querySelector('.pj-view')
      ?.animate(
        { opacity: [0, 1], translate: ['0 8px', '0 0'] },
        { duration: 300, easing: EASE_OUT }
      )
      .finished.catch(() => {})
    if (old.dataset.on === 'prev') delete old.dataset.on
  }

  const pick = new IntersectionObserver(
    (entries) => {
      // keyboard focus in the list owns the stage until it leaves
      if (index.querySelector(':focus-visible')) return
      entries.forEach(
        (e) => e.isIntersecting && show(rows.indexOf(e.target as HTMLElement))
      )
    },
    { rootMargin: '-50% 0px -50% 0px' }
  )
  rows.forEach((r) => pick.observe(r))
  const onFocus = (e: FocusEvent) => {
    const row = (e.target as Element).closest<HTMLElement>('.pj-row')
    if (row) show(rows.indexOf(row))
  }
  index.addEventListener('focusin', onFocus)
  rows[0]?.toggleAttribute('data-active', true)
  // narrow → wide: the hidden stage kept its old pane while the rows moved on
  const resync = () => wide.matches && show(want)
  wide.addEventListener('change', resync)

  let build: IntersectionObserver | undefined
  if (moving) {
    stage.dataset.build = 'pending'
    build = new IntersectionObserver(
      ([e]) => {
        if (e.intersectionRatio < 0.34) return // threshold .35, float slack
        build?.disconnect()
        stage.dataset.build = 'done'
        type(panes[cur], 600, 500)
        ;[cur - 1, cur + 1].forEach(warm)
      },
      { threshold: 0.35 }
    )
    build.observe(stage)
  } else stage.dataset.build = 'done'

  return () => {
    pick.disconnect()
    build?.disconnect()
    index.removeEventListener('focusin', onFocus)
    wide.removeEventListener('change', resync)
  }
}
