import { profile } from '../../../data/profile'
import styles from './Contact.module.css'

const currentYear = new Date().getFullYear()

const channels = [
  { label: 'E-mail', detail: profile.email, href: `mailto:${profile.email}`, external: false },
  {
    label: 'LinkedIn',
    detail: profile.links.linkedin.replace('https://www.', ''),
    href: profile.links.linkedin,
    external: true,
  },
  {
    label: 'GitHub',
    detail: profile.links.github.replace('https://', ''),
    href: profile.links.github,
    external: true,
  },
]

export default function Contact() {
  return (
    <footer id="contato" className={styles.contact}>
      <p className={styles.lede}>Gostou de algum projeto? Me chama.</p>
      {/* Cada linha inteira é o link: o efeito não "foge" do mouse quando a palavra encolhe. */}
      <ul className={styles.links}>
        {channels.map((channel) => (
          <li key={channel.label}>
            <a
              className={styles.row}
              href={channel.href}
              {...(channel.external ? { target: '_blank', rel: 'noreferrer' } : {})}
            >
              <span className={styles.label}>{channel.label}</span>
              <span className={styles.detail}>{channel.detail}</span>
            </a>
          </li>
        ))}
      </ul>
      <p className={styles.fineprint}>
        {profile.firstName} {profile.lastName}, {currentYear}
      </p>
    </footer>
  )
}
