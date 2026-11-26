import { drawCydonia, CYDONIA_POINTS } from '../../components/CydoniaDrawing/cydoniaDrawing.js'

/*
 * Builds the night scene of the hero as SVG markup, layer by layer.
 * The SVG is 1600 × 900 units and is cropped to fill the screen.
 *
 * Shapes are random but always the same (a seeded random), so the scene looks identical on
 * every visit and on the server.
 *
 * Colours come from classes styled in RoverHero.module.css:
 *   ln = outlined shape · nf = no fill · o = lavender outline · of = lavender fill
 *   star = small light dot · dust = small lavender dot · plus = twinkling plus mark
 */

export const PLANET = { cx: 1480, cy: 250, r: 330 }
export const ROVER_AT = { x: 560, y: 245, scale: 0.98 }
const GROUND_Y = 735

export default class HeroScene {
  constructor(seed = 2016) {
    this.seed = seed
  }

  random() {
    this.seed = (this.seed * 16807) % 2147483647
    return this.seed / 2147483647
  }

  sky() {
    let s = ''
    const pluses = [[1010, 120], [1530, 640], [880, 330], [1160, 300], [860, 520], [760, 70], [1400, 760]]
    pluses.forEach(([x, y], i) => {
      s += `<path class="plus twinkle" style="--d:${(i * 0.7).toFixed(1)}s" d="M${x - 11} ${y}h22M${x} ${y - 11}v22" pathLength="1"/>`
    })
    for (const [x, y] of [[920, 70], [1440, 600], [70, 560], [800, 420]]) {
      for (let i = 0; i < 3; i++)
        for (let j = 0; j < 3; j++) s += `<circle class="star" cx="${x + i * 14}" cy="${y + j * 14}" r="1.8"/>`
    }
    s += '<path class="ln nf" d="M600 470h120M760 470h60" pathLength="1"/>'
    return s
  }

  // A wobbly closed loop, for the craters.
  blob(cx, cy, r, squash) {
    const ph = this.random() * 6
    const ph2 = this.random() * 6
    let d = ''
    for (let i = 0; i <= 40; i++) {
      const a = (i / 40) * Math.PI * 2
      const rr = r * (1 + 0.16 * Math.sin(3 * a + ph) + 0.08 * Math.sin(5 * a + ph2))
      d += (i ? 'L' : 'M') + (cx + Math.cos(a) * rr).toFixed(1) + ' ' + (cy + Math.sin(a) * rr * squash).toFixed(1)
    }
    return d + 'Z'
  }

  planet() {
    const { cx, cy, r } = PLANET
    let s = `<clipPath id="rh-planet-clip"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath>`
    s += `<circle class="ln planet" cx="${cx}" cy="${cy}" r="${r}" pathLength="1"/>`
    s += '<g clip-path="url(#rh-planet-clip)"><g data-role="craters">'
    for (let i = 0; i < 26; i++) {
      const a = this.random() * Math.PI * 2
      const dist = Math.sqrt(this.random()) * r * 0.95
      const x = cx + Math.cos(a) * dist
      const y = cy + Math.sin(a) * dist
      const size = 10 + this.random() ** 2 * 62
      const squash = 0.7 + this.random() * 0.3
      const width = (1 + this.random()).toFixed(1)
      const opacity = (0.45 + this.random() * 0.5).toFixed(2)
      s += `<path class="ln nf o" d="${this.blob(x, y, size, squash)}" pathLength="1" style="stroke-width:${width};opacity:${opacity}"/>`
      if (size > 30) s += `<path class="ln nf o" d="${this.blob(x + 4, y + 3, size * 0.6, squash)}" pathLength="1" style="opacity:.5"/>`
    }
    // the night side of the planet
    s += `</g><circle class="shade" cx="${cx - 120}" cy="${cy + 140}" r="${r}"/></g>`
    return s
  }

  arc(radius, fromDeg, toDeg) {
    const { cx, cy } = PLANET
    const at = (deg) => [cx + radius * Math.cos((deg * Math.PI) / 180), cy + radius * Math.sin((deg * Math.PI) / 180)]
    const [x0, y0] = at(fromDeg)
    const [x1, y1] = at(toDeg)
    return `M${x0.toFixed(1)} ${y0.toFixed(1)}A${radius} ${radius} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`
  }

  range(baseY, height, step, fromX, toX, ridgeChance) {
    const peaks = []
    for (let x = fromX; x <= toX; x += step * (0.6 + this.random() * 0.8)) {
      peaks.push([x, baseY - this.random() ** 1.6 * height])
    }
    const d = `M${fromX} 900L` + peaks.map((p) => p.map((v) => v.toFixed(0)).join(' ')).join('L') + `L${toX} 900Z`
    let s = `<path class="ln" d="${d}" pathLength="1" style="stroke-opacity:.8"/>`
    for (let i = 1; i < peaks.length - 1; i++) {
      if (this.random() < ridgeChance) {
        const [px, py] = peaks[i]
        const [qx, qy] = peaks[i + 1]
        const t = 0.35 + this.random() * 0.3
        s += `<path class="ln nf o" d="M${px} ${py + 6}L${(px + (qx - px) * t).toFixed(0)} ${(py + (qy - py) * t + 10).toFixed(0)}L${(px + (qx - px) * (t + 0.2)).toFixed(0)} ${(py + (qy - py) * (t + 0.2) + 26).toFixed(0)}" pathLength="1"/>`
      }
    }
    return s
  }

  ranges() {
    return (
      this.range(560, 120, 70, -40, 1640, 0.45) +
      this.range(650, 150, 90, -40, 700, 0.6) +
      this.range(690, 90, 80, 1150, 1640, 0.5)
    )
  }

  // Flat ground with tracks running to the horizon and cross lines that move (see HeroDirector).
  ground() {
    let s = `<rect class="groundFill" x="-40" y="${GROUND_Y}" width="1700" height="200"/>`
    s += `<path class="ln nf" d="M-40 ${GROUND_Y}H1640" pathLength="1"/>`
    for (const x of [-200, 200, 520, 1080, 1400, 1800]) {
      s += `<path class="ln nf" d="M${(800 + (x - 800) * 0.08).toFixed(0)} ${GROUND_Y}L${x} 900" pathLength="1" style="stroke-opacity:.5"/>`
    }
    s += '<g data-role="groundLines">'
    for (let i = 0; i < 7; i++) s += `<path class="ln nf" d="M-40 760H1640" pathLength="1" style="stroke-opacity:.35"/>`
    s += '</g>'
    for (let i = 0; i < 14; i++) {
      const x = (this.random() * 1600).toFixed(0)
      const y = (750 + this.random() * 140).toFixed(0)
      s +=
        this.random() < 0.35
          ? `<path class="ln" d="M${x} ${y}l14 -14l12 6l8 8z" pathLength="1"/>`
          : `<circle class="dust" cx="${x}" cy="${y}" r="${(1.5 + this.random() * 2).toFixed(1)}"/>`
    }
    return s
  }

  rover() {
    return drawCydonia()
  }

  // The crosshair that hunts each part while the callouts draw in.
  crosshair() {
    return (
      '<g data-role="crosshair" transform="translate(1000 520)"><g data-role="crosshairRing">' +
      '<circle class="ln nf o" r="34" pathLength="1"/>' +
      '<path class="ln nf o" d="M-56 0h40M16 0h40M0 -56v40M0 16v40" pathLength="1"/></g>' +
      '<circle class="dot" r="5"/></g>'
    )
  }

  // One group per fact: a lead line, a pin on the part, the part's name and the fact.
  // Text positions are set later by HeroDirector, so they line up with the page's margin.
  callouts(callouts) {
    return callouts
      .map(
        (c, i) =>
          `<g class="callout" data-index="${i}" opacity="0">` +
          '<path class="ln nf o lead" d="M0 0" pathLength="1"/>' +
          '<circle class="dot pin" r="7"/>' +
          `<text class="part" y="${calloutY(i) - 40}" font-size="18">${escape(c.part)}</text>` +
          `<text class="fact" y="${calloutY(i)}" font-size="30">${escape(c.text)}</text></g>`,
      )
      .join('')
  }
}

/** Where a callout's fact sits, top to bottom. */
export function calloutY(index) {
  return 250 + index * 130
}

/** A point on the rover drawing, in scene coordinates (before the scroll zoom). */
export function scenePoint(name) {
  const [x, y] = CYDONIA_POINTS[name]
  return [ROVER_AT.x + x * ROVER_AT.scale, ROVER_AT.y + y * ROVER_AT.scale]
}

function escape(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}
