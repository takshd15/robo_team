import SmartLink from '../SmartLink/SmartLink.jsx'
import { navLinks, footerLinks } from '../../data/navigation.js'
import { useContent } from '../../content/useContent.js'
import { waitingList } from '../../data/waitingList.js'
import logo from '../../assets/images/whitefg_purplebg.png'
import styles from './Footer.module.css'

const year = new Date().getFullYear()

export default function Footer() {
  const socials = useContent('socials')

  return (
    <footer className={styles.footer}>
      <div className={`wrap ${styles.columns}`}>
        <div>
          <img src={logo} alt="RoboTeam Twente" className={styles.logo} />
          <p>Innovate and inspire in the fields of robotics and AI.</p>
        </div>
        <div>
          <h4>Explore</h4>
          <ul>
            {[...navLinks, ...footerLinks].map((link) => (
              <li key={link.href}>
                <SmartLink href={link.href}>{link.label}</SmartLink>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Follow</h4>
          <ul>
            {socials.map((social) => (
              <li key={social.href}>
                <SmartLink href={social.href}>{social.label}</SmartLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className={`wrap ${styles.bottom}`}>
        <p>© {year} RoboTeam Twente. All rights reserved.</p>
        <p className={styles.credits}>
          Footage: {waitingList.video.credit}, via Wikimedia Commons. Crew and rover photographs: RoboTeam
          Twente. Partner logos belong to their owners.
        </p>
      </div>
    </footer>
  )
}
