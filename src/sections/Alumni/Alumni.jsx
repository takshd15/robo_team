import Reveal from '../../components/Reveal/Reveal.jsx'
import WordRise from '../../components/WordRise/WordRise.jsx'
import { useContent } from '../../content/useContent.js'
import { alumniIntro } from '../../data/alumni.js'
import styles from './Alumni.module.css'

// "crew 2019/20", or "crews 2017/18 and 2020/21" for someone in more than one crew.
function crewLabel(year) {
  if (!year) return ''
  return /\band\b|,/.test(year) ? `crews ${year}` : `crew ${year}`
}

export default function Alumni() {
  const alumni = useContent('alumni')

  return (
    <section id="alumni" aria-labelledby="alumni-title">
      <div className="wrap">
        <div className={styles.head}>
          <WordRise as="h2" id="alumni-title" text={alumniIntro.title} className={styles.title} />
          <Reveal as="p" order={1} className={styles.lead}>
            {alumniIntro.lead}
          </Reveal>
        </div>
        <div className={styles.quotes}>
          {alumni.map((person, i) => (
            <Reveal as="figure" key={person.id ?? person.name} order={i % 2} className={styles.figure}>
              <blockquote>{person.quote}</blockquote>
              <figcaption>
                {person.photo && <img src={person.photo} alt="" width="40" height="40" loading="lazy" />}
                <span>
                  <b>{person.name}</b>
                  {[crewLabel(person.year), person.role].filter(Boolean).map((part) => ` · ${part}`)}
                </span>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
