import { calloutY, scenePoint } from './HeroScene.js'

/*
 * Runs the hero: the idle motion (wheels, mast, planet, orbiting dot, ground) and, on wide
 * screens, the pinned scroll story:
 *
 *   0–30%   the title leaves, Cydonia steps forward
 *   30–72%  three facts draw in one by one, the crosshair hunts each part
 *   82–100% Cydonia drives off to the right, the facts fade
 *
 * Phones and reduced motion get no pin (the CSS decides the height); reduced motion also gets
 * no moving parts at all.
 *
 * Usage: const director = new HeroDirector({ section, art, copy, column, callouts }); director.start(); … director.stop()
 *   copy   = the title block, faded out as the story starts
 *   column = an element whose left edge is the page margin; the facts line up with it
 */

const PINNED = '(min-width: 901px) and (prefers-reduced-motion: no-preference)'
const ZOOM = 0.16 // how much bigger Cydonia gets while the facts show
const ZOOM_CENTRE = [1000, 720]
const BODY_LEFT = 854 // left edge of the chassis in scene units, before the zoom
const ARM_RIGHT = 1420 // tip of the gripper in scene units, before the zoom
const DRAWING_TIME = 4200 // ms the line-drawing entrance takes

const smooth = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

export default class HeroDirector {
  constructor({ section, art, copy, column, callouts }) {
    this.section = section
    this.art = art
    this.copy = copy
    this.column = column
    this.points = callouts.map((c, i) => ({ at: scenePoint(c.points), y: calloutY(i) }))

    const find = (role) => art.querySelector(`[data-role="${role}"]`)
    this.craters = find('craters')
    this.orbit = find('orbit')
    this.orbitDot = find('orbitDot')
    this.rover = find('roverMove')
    this.crosshair = find('crosshair')
    this.crosshairRing = find('crosshairRing')
    this.groundLines = [...find('groundLines').children]
    this.wheels = [...art.querySelectorAll('.spin')].map((g) => {
      const w = g.closest('.wheel')
      return { g, cx: +w.dataset.cx, cy: +w.dataset.cy }
    })
    this.head = art.querySelector('.head')
    this.antenna = art.querySelector('.antenna')
    this.callouts = [...art.querySelectorAll('.callout')].map((g) => ({
      g,
      lead: g.querySelector('.lead'),
      pin: g.querySelector('.pin'),
      texts: [...g.querySelectorAll('text')],
    }))

    this.pinned = matchMedia(PINNED)
    this.reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    this.visible = true
    this.raf = 0
    this.angle = 0
    this.groundShift = 0
    this.crosshairAt = [1000, 520]
    this.leadEnd = 580
    this.shiftX = -260

    this.tick = this.tick.bind(this)
    this.wake = this.wake.bind(this)
    this.layout = this.layout.bind(this)
    this.onVisibility = this.onVisibility.bind(this)
  }

  start() {
    this.staggerDrawing()
    if (this.reduced) {
      this.art.classList.remove('drawing')
      return
    }
    this.drawingTimer = setTimeout(() => this.art.classList.remove('drawing'), DRAWING_TIME)
    this.orbitLength = this.orbit.getTotalLength()
    this.startTime = performance.now()
    this.previous = this.startTime

    this.observer = new IntersectionObserver(([entry]) => {
      this.visible = entry.isIntersecting
      if (this.visible) this.wake()
    })
    this.observer.observe(this.section)
    addEventListener('scroll', this.wake, { passive: true })
    addEventListener('resize', this.layout)
    document.addEventListener('visibilitychange', this.onVisibility)
    this.pinned.addEventListener('change', this.layout)
    // the facts are measured, so wait for the font before lining them up
    document.fonts?.ready.then(() => this.layout())
    this.layout()
    this.wake()
  }

  stop() {
    cancelAnimationFrame(this.raf)
    clearTimeout(this.drawingTimer)
    this.observer?.disconnect()
    removeEventListener('scroll', this.wake)
    removeEventListener('resize', this.layout)
    document.removeEventListener('visibilitychange', this.onVisibility)
    this.pinned.removeEventListener('change', this.layout)
  }

  // The entrance: every line draws itself, layer by layer (sky first, the near wheels last).
  staggerDrawing() {
    const layers = [
      '[data-role="sky"]',
      '[data-role="planet"]',
      '[data-role="orbit"]',
      '[data-role="orbit2"]',
      '[data-role="ranges"]',
      '[data-role="ground"]',
      '[data-role="rover"] > [data-part="mech"]:first-child',
      '[data-role="rover"] [data-part="body"]',
      '[data-role="rover"] [data-part="sci"]',
      '[data-role="rover"] [data-part="emb"]',
      '[data-role="rover"] [data-part="elec"]',
      '[data-role="rover"] [data-part="soft"]',
      '[data-role="rover"] [data-part="ctrl"]',
      '[data-role="rover"] > [data-part="mech"]:last-child',
      '[data-role="crosshairLayer"]',
    ]
    layers.forEach((selector, layer) => {
      this.art.querySelectorAll(selector).forEach((root) => {
        const lines = root.matches('.ln,.tb,.plus,.tbi') ? [root] : root.querySelectorAll('.ln,.tb,.tbi,.plus')
        lines.forEach((el, i) => {
          el.setAttribute('pathLength', 1)
          el.style.setProperty('--d', (layer * 0.11 + Math.min(i, 30) * 0.012).toFixed(3) + 's')
        })
      })
    })
  }

  // Line the facts up with the page's left margin (the title's left edge), and move Cydonia
  // just far enough left to sit beside them, never on top of them.
  layout() {
    const ctm = this.art.getScreenCTM()
    if (!ctm) return
    const toScene = (screenX) => (screenX - ctm.e) / ctm.a
    const left = toScene(this.column.getBoundingClientRect().left)
    const right = toScene(this.art.getBoundingClientRect().right)

    let widest = 0
    for (const { texts } of this.callouts) {
      texts.forEach((t) => t.setAttribute('x', left.toFixed(1)))
      widest = Math.max(widest, ...texts.map((t) => t.getComputedTextLength()))
    }
    const textRight = left + widest
    this.leadEnd = textRight + 24

    const scale = 1 + ZOOM
    const wanted = textRight + 56 - (ZOOM_CENTRE[0] + (BODY_LEFT - ZOOM_CENTRE[0]) * scale)
    const roomOnRight = right - 24 - (ZOOM_CENTRE[0] + (ARM_RIGHT - ZOOM_CENTRE[0]) * scale)
    this.shiftX = Math.max(-260, Math.min(wanted, roomOnRight, 200))
    this.wake()
  }

  onVisibility() {
    if (!document.hidden) {
      this.previous = performance.now()
      this.wake()
    }
  }

  wake() {
    if (!this.visible) return
    cancelAnimationFrame(this.raf)
    this.raf = requestAnimationFrame(this.tick)
  }

  // How far through the pinned story we are, 0 to 1. Always 0 when not pinned.
  progress() {
    if (!this.pinned.matches) return 0
    const box = this.section.getBoundingClientRect()
    const span = this.section.offsetHeight - innerHeight
    return span > 0 ? Math.min(1, Math.max(0, -box.top / span)) : 0
  }

  tick(now) {
    if (!this.visible || document.hidden) return
    const dt = Math.min(64, now - this.previous)
    this.previous = now
    const p = this.progress()
    const out = smooth(0.08, 0.3, p)
    const zoom = smooth(0.1, 0.38, p)
    const drive = smooth(0.82, 1, p)
    const shown = [smooth(0.3, 0.42, p), smooth(0.45, 0.57, p), smooth(0.6, 0.72, p)]
    const t = (now - this.startTime) / 1000

    // the title leaves, Cydonia steps forward, then drives off
    this.copy.style.opacity = 1 - out
    this.copy.style.transform = `translateY(${-60 * out}px)`
    const scale = 1 + ZOOM * zoom
    const tx = this.shiftX * zoom + 1100 * drive * drive
    const ty = -40 * zoom
    const [zx, zy] = ZOOM_CENTRE
    this.rover.setAttribute('transform', `translate(${tx} ${ty}) translate(${zx} ${zy}) scale(${scale}) translate(${-zx} ${-zy})`)

    // wheels roll slowly, fast while driving
    const speed = 0.05 + 2.2 * drive + 0.25 * zoom
    this.angle = (this.angle + speed * dt * 0.06) % 360
    for (const w of this.wheels) w.g.setAttribute('transform', `rotate(${this.angle.toFixed(2)} ${w.cx} ${w.cy})`)

    // the ground rushes past
    this.groundShift = (this.groundShift + (0.00012 + 0.0016 * drive) * dt) % 1
    this.groundLines.forEach((line, i) => {
      const k = (i / this.groundLines.length + this.groundShift) % 1
      line.setAttribute('d', `M-40 ${(735 + 170 * k * k).toFixed(1)}H1640`)
      line.style.strokeOpacity = (0.08 + 0.4 * k).toFixed(2)
    })

    // the mast looks around, the antenna blinks, the planet turns
    this.head?.setAttribute('transform', `rotate(${(Math.sin(t * 0.7) * 3).toFixed(2)} 594 118)`)
    if (this.antenna) this.antenna.style.opacity = Math.sin(t * 3.2) > 0.6 ? 1 : 0.25
    this.craters.setAttribute('transform', `rotate(${(t * 1.2 + p * 40).toFixed(2)} 1480 250)`)

    // a dot travels the orbit
    const along = (t / 16) % 1
    const point = this.orbit.getPointAtLength(this.orbitLength * along)
    this.orbitDot.setAttribute('cx', point.x.toFixed(1))
    this.orbitDot.setAttribute('cy', point.y.toFixed(1))
    this.orbitDot.setAttribute('opacity', Math.min(1, Math.min(along, 1 - along) * 12).toFixed(2))

    // the facts draw in; the crosshair hunts the newest one
    let target = [1010 + Math.sin(t * 0.5) * 120, 560 + Math.cos(t * 0.37) * 60]
    this.callouts.forEach(({ g, lead, pin }, i) => {
      const v = shown[i] * (1 - drive)
      g.setAttribute('opacity', Math.min(1, v * 1.6).toFixed(2))
      const [ax, ay] = this.points[i].at
      const y = this.points[i].y
      const sx = zx + (ax - zx) * scale + tx
      const sy = zy + (ay - zy) * scale + ty
      lead.setAttribute('d', `M${sx.toFixed(1)} ${sy.toFixed(1)}L${(sx - 60).toFixed(1)} ${y - 10}H${this.leadEnd.toFixed(1)}`)
      lead.style.strokeDashoffset = (1 - v).toFixed(3)
      pin.setAttribute('cx', sx.toFixed(1))
      pin.setAttribute('cy', sy.toFixed(1))
      if (shown[i] > 0 && (i === this.callouts.length - 1 || shown[i + 1] === 0)) target = [sx, sy]
    })
    this.crosshairAt[0] += (target[0] - this.crosshairAt[0]) * 0.08
    this.crosshairAt[1] += (target[1] - this.crosshairAt[1]) * 0.08
    this.crosshair.setAttribute('transform', `translate(${this.crosshairAt[0].toFixed(1)} ${this.crosshairAt[1].toFixed(1)})`)
    this.crosshairRing.setAttribute('transform', `rotate(${(t * 30) % 360})`)
    this.crosshair.setAttribute('opacity', (1 - drive).toFixed(2))

    this.raf = requestAnimationFrame(this.tick)
  }
}
