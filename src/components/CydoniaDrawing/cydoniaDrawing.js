/*
 * Cydonia as a line drawing, returned as SVG markup (a string).
 * Used twice: driving in the hero, and in "Meet Cydonia" where one part lights up.
 *
 * The drawing is a side view in its own coordinates (about 190–880 wide, 86–560 high).
 * Every part sits in a <g data-part="…"> so a subteam can be highlighted:
 *   mech = wheels and suspension · body = chassis · emb = connector panel
 *   sci = sample box · elec = electronics bay and antenna · soft = mast and cameras · ctrl = arm
 *
 * Four wheels, like the real rover: a front and a rear wheel on each side.
 * The far side is the same wheels drawn first, shifted up and to the right.
 *
 * Class names inside the markup (ln, tb, wheel, spin, …) are styled by whoever shows the drawing,
 * see RoverHero.module.css and MeetCydonia.module.css.
 */

const FAR_SIDE = [46, -26]
const REAR_HUB = [250, 498]
const FRONT_HUB = [700, 498]
const HUBS = [REAR_HUB, FRONT_HUB]
const PIVOT = [430, 392]
const WHEEL_RADIUS = 62

const line = (tag, attrs, extra = '') => `<${tag} class="ln ${extra}" ${attrs}/>`
const tube = (d) => `<path class="tb" d="${d}"/><path class="tbi" d="${d}"/>`
const joint = (x, y, r) =>
  line('circle', `cx="${x}" cy="${y}" r="${r}"`) + line('circle', `cx="${x}" cy="${y}" r="${(r * 0.42).toFixed(1)}"`, 'of')
const polar = (cx, cy, angle, r) => {
  const t = (angle * Math.PI) / 180
  return [(cx + Math.cos(t) * r).toFixed(1), (cy + Math.sin(t) * r).toFixed(1)]
}

function wheel(cx, cy) {
  const depth = [22, -12.5]
  const len = Math.hypot(...depth)
  const n = [(-depth[1] / len) * WHEEL_RADIUS, (depth[0] / len) * WHEEL_RADIUS]
  let s = `<g class="wheel" data-cx="${cx}" data-cy="${cy}">`

  // the back face and the tyre's side, so the wheel has thickness
  s += line('circle', `cx="${cx + depth[0]}" cy="${cy + depth[1]}" r="${WHEEL_RADIUS}"`)
  s += line(
    'path',
    `d="M${cx + n[0]} ${cy + n[1]}L${cx + depth[0] + n[0]} ${cy + depth[1] + n[1]}L${cx + depth[0] - n[0]} ${cy + depth[1] - n[1]}L${cx - n[0]} ${cy - n[1]}Z"`,
  )
  // tread lines across the visible band
  for (let a = -70; a <= 110; a += 20) {
    const t = (a * Math.PI) / 180
    if (Math.cos(t) * n[0] + Math.sin(t) * n[1] > 0) {
      const [x, y] = polar(cx, cy, a, WHEEL_RADIUS)
      s += line('path', `d="M${x} ${y}l${depth[0]} ${depth[1]}"`, 'nf')
    }
  }
  s += line('circle', `cx="${cx}" cy="${cy}" r="${WHEEL_RADIUS}"`)

  // the part that turns: tread teeth, rim, spokes, hub
  s += '<g class="spin">'
  for (let a = 0; a < 360; a += 18) {
    const [x0, y0] = polar(cx, cy, a, 52)
    const [x1, y1] = polar(cx, cy, a, WHEEL_RADIUS)
    s += line('path', `d="M${x0} ${y0}L${x1} ${y1}"`, 'nf')
  }
  s += line('circle', `cx="${cx}" cy="${cy}" r="40"`, 'nf')
  for (let a = 0; a < 360; a += 72) {
    const [x0, y0] = polar(cx, cy, a, 13)
    const [x1, y1] = polar(cx, cy, a, 34)
    s += line('path', `d="M${x0} ${y0}L${x1} ${y1}"`, 'nf')
  }
  s += line('circle', `cx="${cx}" cy="${cy}" r="12"`, 'o') + line('circle', `cx="${cx}" cy="${cy}" r="4"`, 'of')
  return s + '</g></g>'
}

// One rocker leg per wheel, hinged at the pivot under the body.
function suspension() {
  const [rx, ry] = REAR_HUB
  const [fx, fy] = FRONT_HUB
  const [px, py] = PIVOT
  return (
    tube(`M${px} ${py}L640 412L${fx} ${fy}`) +
    tube(`M${px} ${py}L310 436L${rx} ${ry}`) +
    joint(px, py, 16) +
    HUBS.map(([x, y]) => joint(x, y, 14)).join('')
  )
}

function wheelsAndLegs() {
  return HUBS.map(([x, y]) => wheel(x, y)).join('') + suspension()
}

function chassis() {
  return (
    '<g data-part="body">' +
    line('path', 'd="M300 300H640V394H300Z"') +
    line('path', 'd="M300 300L346 274H686L640 300Z"') +
    line('path', 'd="M640 300L686 274V368L640 394Z"') +
    line('path', 'd="M420 306V352M540 306V352M300 352H640"', 'nf') +
    line('rect', 'x="452" y="362" width="10" height="20"', 'o') +
    '<text class="txt" x="316" y="334" font-size="15" letter-spacing="4">CYDONIA</text></g>'
  )
}

function connectorPanel() {
  let s = '<g data-part="emb">'
  for (let i = 0; i < 6; i++) s += line('rect', `x="${560 + i * 12}" y="314" width="6" height="26" rx="1.5"`)
  s += line('path', 'd="M650 330L676 315V340L650 355Z"')
  s += line('circle', 'cx="658" cy="338" r="4"', 'o') + line('circle', 'cx="669" cy="331" r="4"', 'o')
  return s + '</g>'
}

function sampleBox() {
  return (
    '<g data-part="sci">' +
    line('rect', 'x="314" y="360" width="64" height="26" rx="2"') +
    line('path', 'd="M326 373h40"', 'nf') +
    line('circle', 'cx="370" cy="373" r="3"', 'of') +
    '</g>'
  )
}

function electronicsBay() {
  let s = '<g data-part="elec">'
  s += line('path', 'd="M370 256H500V292H370Z"')
  s += line('path', 'd="M370 256L396 241H526L500 256Z"')
  s += line('path', 'd="M500 256L526 241V277L500 292Z"')
  for (let i = 0; i < 7; i++) s += line('path', `d="M${384 + i * 16} 262V286"`, 'nf')
  s += line('ellipse', 'cx="446" cy="282" rx="17" ry="5.5"')
  s += line('rect', 'x="324" y="262" width="12" height="26" rx="2"')
  s += line('path', 'd="M330 262L318 140"', 'nf')
  s += line('circle', 'cx="318" cy="140" r="5"', 'of antenna')
  return s + '</g>'
}

function mastAndCameras() {
  return (
    '<g data-part="soft">' +
    line('rect', 'x="583" y="134" width="12" height="160"') +
    line('rect', 'x="580" y="266" width="18" height="6"') +
    line('rect', 'x="580" y="182" width="18" height="6"') +
    '<g class="head">' +
    line('path', 'd="M548 98H640V138H548Z"') +
    line('path', 'd="M548 98L568 86H660L640 98Z"') +
    line('path', 'd="M640 98L660 86V126L640 138Z"') +
    line('rect', 'x="556" y="107" width="76" height="20" rx="3"') +
    line('circle', 'cx="570" cy="117" r="5"', 'o') +
    line('circle', 'cx="618" cy="117" r="5"', 'o') +
    line('rect', 'x="646" y="98" width="22" height="12" rx="3"') +
    line('rect', 'x="646" y="116" width="22" height="12" rx="3"') +
    line('circle', 'cx="668" cy="104" r="6"', 'o') +
    line('circle', 'cx="668" cy="122" r="6"', 'o') +
    '</g></g>'
  )
}

function arm() {
  return (
    '<g data-part="ctrl">' +
    line('ellipse', 'cx="636" cy="281" rx="22" ry="7"') +
    line('rect', 'x="614" y="262" width="44" height="19"') +
    line('ellipse', 'cx="636" cy="262" rx="22" ry="7"') +
    tube('M636 250L760 186') +
    tube('M760 186L842 262') +
    joint(636, 250, 16) +
    joint(760, 186, 13) +
    joint(842, 262, 10) +
    line('path', 'd="M836 268L850 300H872L866 266Z"') +
    line('path', 'd="M852 298L846 326L854 328L862 300Z"') +
    line('path', 'd="M866 298L878 322L871 327L860 302Z"') +
    '</g>'
  )
}

/** The whole rover, far side first so the near side draws over it. */
export function drawCydonia() {
  return (
    `<g data-part="mech"><g transform="translate(${FAR_SIDE[0]},${FAR_SIDE[1]})">${wheelsAndLegs()}</g></g>` +
    chassis() +
    connectorPanel() +
    sampleBox() +
    electronicsBay() +
    mastAndCameras() +
    arm() +
    `<g data-part="mech">${wheelsAndLegs()}</g>`
  )
}

/** Points on the drawing that the hero's callouts point at, in the drawing's own coordinates. */
export const CYDONIA_POINTS = {
  frontWheel: FRONT_HUB,
  gripper: [862, 326],
  sampleBox: [346, 373],
}
