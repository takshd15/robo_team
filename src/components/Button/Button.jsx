import SmartLink from '../SmartLink/SmartLink.jsx'
import HorizonMark from '../HorizonMark/HorizonMark.jsx'
import styles from './Button.module.css'

// A pill-shaped link. variant="primary" is filled purple, variant="ghost" is outlined.
// `mark` adds the horizon disc in front of the text (used for "Join" buttons).
export default function Button({ href, variant = 'primary', small = false, mark = false, className = '', children }) {
  return (
    <SmartLink
      href={href}
      className={`${styles.button} ${styles[variant]} ${small ? styles.small : ''} ${mark ? styles.withMark : ''} ${className}`}
    >
      {mark && <HorizonMark />}
      {children}
    </SmartLink>
  )
}
