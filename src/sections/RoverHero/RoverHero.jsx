import { useEffect, useMemo, useRef, useState } from 'react'
import Button from '../../components/Button/Button.jsx'
import SmartLink from '../../components/SmartLink/SmartLink.jsx'
import WordRise from '../../components/WordRise/WordRise.jsx'
import { useContent } from '../../content/useContent.js'
import { hero } from '../../data/hero.js'
import HeroScene, { PLANET, ROVER_AT } from './HeroScene.js'
import HeroDirector from './HeroDirector.js'
import styles from './RoverHero.module.css'

/*
 * The opening screen of the front page: a night scene drawn in lines, with Cydonia in it.
 * On wide screens the scene stays pinned while you scroll: the title leaves, three facts about
 * the rover draw in, and Cydonia drives off. HeroScene draws the scene, HeroDirector moves it.
 * The words live in data/hero.js.
 */

// The scene's markup is the same on every visit, so it is built once.
function buildScene() {
  const scene = new HeroScene()
  return {
    sky: scene.sky(),
    planet: scene.planet(),
    ranges: scene.ranges(),
    ground: scene.ground(),
    rover: scene.rover(),
    crosshair: scene.crosshair(),
    callouts: scene.callouts(hero.callouts),
    orbit: scene.arc(560, 150, 262),
    orbit2: scene.arc(420, 168, 250),
  }
}

export default function RoverHero() {
  const section = useRef(null)
  const art = useRef(null)
  const copy = useRef(null)
  const column = useRef(null)
  const [ready, setReady] = useState(false)
  const scene = useMemo(() => buildScene(), [])

  const stats = useContent('stats')
  const members = stats.find((s) => s.id === 'team-members' || s.label === 'Team members')?.value
  const intro = hero.intro.replace('{members}', members ?? 'a team of')

  useEffect(() => {
    const director = new HeroDirector({
      section: section.current,
      art: art.current,
      copy: copy.current,
      column: column.current,
      callouts: hero.callouts,
    })
    director.start()
    const frame = requestAnimationFrame(() => setReady(true))
    return () => {
      cancelAnimationFrame(frame)
      director.stop()
    }
  }, [])

  const html = (markup) => ({ dangerouslySetInnerHTML: { __html: markup } })

  return (
    <section ref={section} className={`${styles.hero} ${ready ? styles.ready : ''}`} aria-labelledby="hero-title">
      <div className={styles.pin}>
        <svg
          ref={art}
          className={`${styles.art} drawing`}
          viewBox="0 0 1600 900"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <g data-role="sky" {...html(scene.sky)} />
          <g data-role="planet" {...html(scene.planet)} />
          <path data-role="orbit" className="ln nf o" d={scene.orbit} />
          <path data-role="orbit2" className="ln nf dim" strokeDasharray="6 10" d={scene.orbit2} />
          <g data-role="ranges" {...html(scene.ranges)} />
          <g data-role="ground" {...html(scene.ground)} />
          <g data-role="roverMove">
            <g
              data-role="rover"
              transform={`translate(${ROVER_AT.x} ${ROVER_AT.y}) scale(${ROVER_AT.scale})`}
              {...html(scene.rover)}
            />
          </g>
          <g data-role="callouts" {...html(scene.callouts)} />
          <g data-role="crosshairLayer" {...html(scene.crosshair)} />
          <circle data-role="orbitDot" className="dot" r="13" cx={PLANET.cx} cy={PLANET.cy - 560} opacity="0" />
        </svg>

        <div ref={copy} className={styles.copy}>
          <div ref={column} className="wrap">
            <WordRise as="h1" id="hero-title" text={hero.title} shown={ready} className={styles.title} />
            <p className={`${styles.intro} ${styles.enter}`}>{intro}</p>
            <div className={`${styles.actions} ${styles.enter}`}>
              <Button href={hero.primary.href} mark className={styles.primary}>
                {hero.primary.label}
              </Button>
              <SmartLink href={hero.secondary.href} className={styles.textLink}>
                {hero.secondary.label}
              </SmartLink>
            </div>
          </div>
        </div>

        <div className={`wrap ${styles.foot} ${styles.enter}`}>
          <span>{hero.coordinates}</span>
          <span className={styles.cue}>
            <i aria-hidden="true" />
            {hero.scrollHint}
          </span>
        </div>
      </div>
    </section>
  )
}
