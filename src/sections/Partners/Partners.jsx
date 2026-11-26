import Reveal from '../../components/Reveal/Reveal.jsx'
import WordRise from '../../components/WordRise/WordRise.jsx'
import SmartLink from '../../components/SmartLink/SmartLink.jsx'
import { useContent } from '../../content/useContent.js'
import { partnersIntro } from '../../data/partners.js'
import styles from './Partners.module.css'

/** One tile: the logo if there is one, the name if there isn't; a link when there is a website. */
function PartnerTile({ partner, main }) {
  const className = `${styles.tile} ${main ? styles.main : ''}`
  const inside = partner.logo ? (
    <img src={partner.logo} alt={partner.name} loading="lazy" />
  ) : (
    <span className={styles.name}>{partner.name}</span>
  )
  return (
    <li>
      {partner.url ? (
        <SmartLink href={partner.url} className={className}>
          {inside}
        </SmartLink>
      ) : (
        <div className={className}>{inside}</div>
      )}
    </li>
  )
}

/** The intro sentence, with the contact address as a mail link where it says {email}. */
function Lead({ email }) {
  const [before, after = ''] = partnersIntro.lead.split('{email}')
  return (
    <Reveal as="p" order={1} className={styles.lead}>
      {before}
      <a href={`mailto:${email}`}>{email}</a>
      {after}
    </Reveal>
  )
}

export default function Partners() {
  const partners = useContent('partners')
  const { email } = useContent('contact')
  const main = partners.filter((p) => p.size === 'Main')
  const rest = partners.filter((p) => p.size !== 'Main')

  return (
    <section id="partners" aria-labelledby="partners-title">
      <div className="wrap">
        <div className={styles.head}>
          <WordRise as="h2" id="partners-title" text={partnersIntro.title} className={styles.title} />
          <Lead email={email} />
        </div>
        {main.length > 0 && (
          <Reveal as="ul" className={`${styles.tiles} ${styles.mainRow}`}>
            {main.map((partner) => (
              <PartnerTile key={partner.id} partner={partner} main />
            ))}
          </Reveal>
        )}
        <Reveal as="ul" order={1} className={styles.tiles}>
          {rest.map((partner) => (
            <PartnerTile key={partner.id} partner={partner} />
          ))}
        </Reveal>
      </div>
    </section>
  )
}
