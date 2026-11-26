import Reveal from '../../components/Reveal/Reveal.jsx'
import SectionHeader from '../../components/SectionHeader/SectionHeader.jsx'
import styles from './About.module.css'

const skills = [
  'Designing and integrating complex robotic systems',
  'Working in multidisciplinary engineering teams',
  'Managing large technical projects',
  'Engineering solutions for real-world challenges',
]

const photo = {
  src: '/images/cydonia/cydonia-with-crew.jpg',
  alt: 'Three crew members crouched around Cydonia outdoors, one adjusting a wheel',
  caption: 'Cydonia with part of the crew, checking the suspension.',
}

export default function About() {
  return (
    <section id="about">
      <div className={`wrap ${styles.grid}`}>
        <div className={styles.text}>
          <SectionHeader
            title="A technical playground."
            lead="RoboTeam Twente is a multidisciplinary student team from the University of Twente and Saxion University of Applied Sciences. Students from many engineering disciplines design, build and program advanced robots, gaining hands-on experience beyond the regular curriculum."
          />
          <Reveal order={1}>
            <h3>Our current project</h3>
            <p>
              We're developing an advanced Mars rover for the international European Rover Challenge.
              University teams from around the world deploy their rovers in a simulated Martian
              environment, where they take on autonomous navigation, terrain traversal and
              environmental analysis.
            </p>
          </Reveal>
          <Reveal order={2}>
            <h3>Our history</h3>
            <p>
              Before turning to planetary robotics, we competed in RoboCup with autonomous soccer robots
              and travelled to competitions around the world. That same spirit now drives our work on
              robots for future space exploration.
            </p>
          </Reveal>
        </div>

        <div className={styles.side}>
          <Reveal as="figure" from="right" className={styles.photo}>
            <img src={photo.src} alt={photo.alt} width="1600" height="1066" loading="lazy" />
            <figcaption>{photo.caption}</figcaption>
          </Reveal>
          <Reveal order={1} className={styles.learn}>
            <h3>What members learn</h3>
            <ul className={styles.skills}>
              {skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
