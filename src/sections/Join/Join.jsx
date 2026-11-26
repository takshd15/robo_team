import { useEffect, useRef } from 'react'
import Reveal from '../../components/Reveal/Reveal.jsx'
import { useContent } from '../../content/useContent.js'
import { waitingList } from '../../data/waitingList.js'
import WaitingListForm from './WaitingListForm.jsx'
import styles from './Join.module.css'

/*
 * "Join the waiting list": a purple panel with the form, between a clip of Mars
 * wheels on the left and a purple strip on the right. The words live in data/waitingList.js.
 * The clip only plays while it is on screen, and never with reduced motion (then it shows its poster).
 */
export default function Join() {
  const { email } = useContent('contact')
  const video = useRef(null)

  useEffect(() => {
    const clip = video.current
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) clip.play().catch(() => {})
      else clip.pause()
    })
    observer.observe(clip)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="join" className={styles.join} aria-labelledby="join-title">
      <div className={`${styles.flank} ${styles.left}`}>
        <video
          ref={video}
          muted
          loop
          playsInline
          preload="none"
          poster={waitingList.video.poster}
          aria-label={waitingList.video.label}
        >
          <source src={waitingList.video.src} type="video/webm" />
        </video>
      </div>

      <Reveal className={styles.panel}>
        <h2 id="join-title">{waitingList.title}</h2>
        <p className={styles.lead}>{waitingList.lead}</p>
        <WaitingListForm to={email} />
        <svg className={styles.rise} viewBox="0 0 200 200" aria-hidden="true">
          <path d="M0 100a100 100 0 0 1 200 0z" transform="translate(0,-4)" />
          <path d="M.6 106h198.8a100 100 0 0 1-198.8 0z" />
        </svg>
      </Reveal>

      <div className={`${styles.flank} ${styles.right}`} aria-hidden="true" />
    </section>
  )
}
