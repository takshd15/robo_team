import styles from './HorizonMark.module.css'

// The horizon disc: a planet cut by the horizon line. Used as the mark inside "Join" buttons.
// It takes the text colour of whatever it sits in, and turns half a circle on hover.
export default function HorizonMark() {
  return (
    <svg className={styles.mark} viewBox="0 0 32 32" aria-hidden="true">
      <path d="M4 17a12 12 0 0 1 24 0z" />
      <path d="M4.6 20h22.8a12 12 0 0 1-22.8 0z" />
    </svg>
  )
}
