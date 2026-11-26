import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Reveal from '../../components/Reveal/Reveal.jsx'
import WordRise from '../../components/WordRise/WordRise.jsx'
import { drawCydonia } from '../../components/CydoniaDrawing/cydoniaDrawing.js'
import { cydonia } from '../../data/cydonia.js'
import styles from './MeetCydonia.module.css'

/*
 * "Meet Cydonia": a list of the engineering subteams beside a drawing of the rover.
 * Pick a subteam and its part of the rover lights up, with one line on what it does
 * and a link to the subteam's page. The words live in data/cydonia.js.
 */
export default function MeetCydonia() {
  const [active, setActive] = useState(cydonia.parts[0].part)
  const drawing = useRef(null)
  const markup = useMemo(() => drawCydonia(), [])
  const current = cydonia.parts.find((p) => p.part === active)

  // light up the chosen part of the drawing
  useEffect(() => {
    drawing.current.querySelectorAll('[data-part]').forEach((g) => {
      g.classList.toggle('on', g.dataset.part === active)
    })
  }, [active])

  return (
    <section id="cydonia" className={styles.section} aria-labelledby="cydonia-title">
      <div className={`wrap ${styles.grid}`}>
        <div className={styles.list}>
          <WordRise as="h2" id="cydonia-title" text={cydonia.title} className={styles.title} />
          <Reveal as="ul" order={1} className={styles.parts}>
            {cydonia.parts.map((p) => (
              <li key={p.part}>
                <button type="button" aria-pressed={p.part === active} onClick={() => setActive(p.part)}>
                  {p.name}
                </button>
              </li>
            ))}
          </Reveal>
          <div className={styles.fact} aria-live="polite">
            {/* the key restarts the fade each time another part is picked */}
            <div key={current.part} className={styles.factBody}>
              <h3>{current.name}</h3>
              <p>{current.fact}</p>
              <Link to={`/team/${current.team}`} className={styles.teamLink}>
                {cydonia.linkLabel}: {current.name} →
              </Link>
            </div>
          </div>
        </div>

        <Reveal order={1} className={styles.stage}>
          <svg className={styles.disc} viewBox="0 0 200 200" aria-hidden="true">
            <path d="M0 100a100 100 0 0 1 200 0z" transform="translate(0,-4)" />
            <path d="M.6 106h198.8a100 100 0 0 1-198.8 0z" />
          </svg>
          <svg
            ref={drawing}
            className={styles.rover}
            viewBox="150 60 760 560"
            role="img"
            aria-label={`Line drawing of Cydonia with the ${current.name} part highlighted`}
            dangerouslySetInnerHTML={{ __html: markup }}
          />
        </Reveal>
      </div>
    </section>
  )
}
