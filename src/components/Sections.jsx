import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useSpring } from 'motion/react'
import Reveal, { SectionTitle } from './Reveal'
import { profile, about, passions, skillGroups, projects, experience } from '../data'

// Icônes des cartes « passions » (section À propos)
const PASSION_ICONS = {
  stats: (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <rect x="8" y="34" width="10" height="20" rx="2" fill="#00cea8" />
      <rect x="23" y="24" width="10" height="30" rx="2" fill="#915eff" />
      <rect x="38" y="14" width="10" height="40" rx="2" fill="#bf61ff" />
      <path d="M8 26L26 14l12 6 18-12" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="56" cy="8" r="3.5" fill="#fff" />
    </svg>
  ),
  dev: (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <rect x="4" y="10" width="42" height="30" rx="4" fill="none" stroke="#915eff" strokeWidth="3" />
      <path d="M17 20l-5 5 5 5M33 20l5 5-5 5M27 18l-4 14" stroke="#fff" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M14 48h22" stroke="#915eff" strokeWidth="3" strokeLinecap="round" />
      <rect x="42" y="24" width="18" height="32" rx="4" fill="#151030" stroke="#00cea8" strokeWidth="3" />
      <circle cx="51" cy="50" r="1.8" fill="#00cea8" />
    </svg>
  ),
}

// Icônes de la frise du parcours
const TIMELINE_ICONS = {
  code: (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <rect x="3" y="6" width="26" height="20" rx="3" fill="#915eff" />
      <path d="M12.5 12.5L9 16l3.5 3.5M19.5 12.5L23 16l-3.5 3.5M17.2 11l-2.4 10" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  school: (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path d="M16 6L2 13l14 7 14-7z" fill="#915eff" />
      <path d="M8 16.5v6c0 2 3.6 4 8 4s8-2 8-4v-6l-8 4z" fill="#fff" />
      <path d="M28 14v8" stroke="#00cea8" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  diploma: (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <rect x="3" y="6" width="22" height="16" rx="2" fill="#fff" />
      <path d="M7 11h14M7 15h9" stroke="#915eff" strokeWidth="2" strokeLinecap="round" />
      <circle cx="24" cy="20" r="5" fill="#F5C542" />
      <path d="M21.5 24l-1.5 5 4-2 4 2-1.5-5" fill="#F5C542" />
    </svg>
  ),
}

const STATUS = {
  done: { label: 'Diplômé', className: 'badge badge--done' },
  current: { label: 'En cours', className: 'badge badge--current' },
}

// Vrai sur petit écran (frise sur une seule colonne)
function useIsNarrow(query = '(max-width: 820px)') {
  const [narrow, setNarrow] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const onChange = () => setNarrow(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [query])
  return narrow
}

// Une étape de la frise : l'icône rebondit, la carte glisse depuis son côté
function TimelineItem({ item, index, narrow }) {
  const fromLeft = !narrow && index % 2 === 0
  const status = STATUS[item.status]
  const view = { once: true, amount: 0.35 }
  return (
    <li className="timeline__item">
      <motion.span
        className="timeline__icon"
        initial={{ opacity: 0, scale: 0.5 }}
        whileInView={{ opacity: 1, scale: [0.5, 1.2, 1] }}
        viewport={view}
        transition={{ duration: 0.6, times: [0, 0.6, 1] }}
      >
        {TIMELINE_ICONS[item.icon ?? 'code']}
      </motion.span>

      <motion.div
        className="timeline__card"
        initial={{ opacity: 0, x: fromLeft ? -100 : 100 }}
        whileInView={{ opacity: [0, 1, 1], x: fromLeft ? [-100, 20, 0] : [100, -20, 0] }}
        viewport={view}
        transition={{ duration: 0.6, times: [0, 0.6, 1], ease: 'easeOut' }}
      >
        {status && <span className={status.className}>{status.label}</span>}
        <h3>{item.role}</h3>
        <p className="timeline__place">{item.place}</p>
        <p className="timeline__desc">{item.description}</p>
        {item.tags && (
          <ul className="chips chips--small timeline__tags">
            {item.tags.map((t) => (
              <li key={t} className="chip">
                {t}
              </li>
            ))}
          </ul>
        )}
      </motion.div>

      <motion.span
        className="timeline__period"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={view}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        {item.period}
      </motion.span>
    </li>
  )
}

// Logos dessinés en SVG (aucune image externe à charger)
function TechLogo({ name }) {
  const logos = {
    HTML5: (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M7 4h34l-3.1 35L24 44l-13.9-5z" fill="#E44D26" />
        <path d="M24 7v34l11.2-3.2L37.8 7z" fill="#F16529" />
        <path d="M14.5 12h19l-.4 4.3H19.3l.4 4.3h13l-1.1 12.4L24 35.2l-7.6-2.2-.5-5.8h4.2l.3 2.9L24 31l3.6-1.1.4-4.9H16z" fill="#fff" />
      </svg>
    ),
    CSS3: (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M7 4h34l-3.1 35L24 44l-13.9-5z" fill="#1572B6" />
        <path d="M24 7v34l11.2-3.2L37.8 7z" fill="#33A9DC" />
        <path d="M33.6 12H14.4l.4 4.3h18.4l-.4 4.3H15.2l.4 4.3h16.8l-.7 7.9L24 35.2l-7.7-2.2-.4-5.2h4.2l.2 2.3L24 31l3.6-1 .4-5H16z" fill="#fff" />
      </svg>
    ),
    TypeScript: (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <rect x="4" y="4" width="40" height="40" rx="5" fill="#3178C6" />
        <path d="M11 24h12v3.5h-4.2V40h-3.6V27.5H11z" fill="#fff" />
        <path d="M35.5 26.2c-1.3-.9-2.6-1.3-3.9-1.3-1.6 0-2.4.6-2.4 1.5 0 2.6 8.3 1.7 8.3 7.6 0 3.6-2.8 5.9-6.8 5.9-1.9 0-3.8-.5-5.2-1.5v-3.8c1.4 1.2 3.2 1.9 5 1.9 1.7 0 2.8-.7 2.8-1.8 0-2.8-8.3-1.8-8.3-7.6 0-3.3 2.6-5.6 6.5-5.6 1.6 0 3 .3 4 .8z" fill="#fff" />
      </svg>
    ),
    Python: (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M23.6 4C14 4 14.6 8.2 14.6 8.2v4.3h9.2v1.3H10.9S4 13 4 23.9s6 10.4 6 10.4h3.6v-5s-.2-6 5.9-6h10.2s5.7.1 5.7-5.5V8.6S36.3 4 23.6 4zm-5.1 3a1.8 1.8 0 1 1 0 3.7 1.8 1.8 0 0 1 0-3.7z" fill="#3776AB" />
        <path d="M24.4 44c9.6 0 9-4.2 9-4.2v-4.3h-9.2v-1.3h12.9S44 35 44 24.1s-6-10.4-6-10.4h-3.6v5s.2 6-5.9 6H18.3s-5.7-.1-5.7 5.5v9.2S11.7 44 24.4 44zm5.1-3a1.8 1.8 0 1 1 0-3.7 1.8 1.8 0 0 1 0 3.7z" fill="#FFD43B" />
      </svg>
    ),
    SQL: (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <ellipse cx="24" cy="10" rx="16" ry="6" fill="#00B4D8" />
        <path d="M8 10v28c0 3.3 7.2 6 16 6s16-2.7 16-6V10c0 3.3-7.2 6-16 6S8 13.3 8 10z" fill="#0077B6" />
        <path d="M8 20c0 3.3 7.2 6 16 6s16-2.7 16-6M8 29c0 3.3 7.2 6 16 6s16-2.7 16-6" stroke="#90E0EF" strokeWidth="2" fill="none" />
      </svg>
    ),
    React: (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <g fill="none" stroke="#61DAFB" strokeWidth="2.2">
          <ellipse cx="24" cy="24" rx="20" ry="7.6" />
          <ellipse cx="24" cy="24" rx="20" ry="7.6" transform="rotate(60 24 24)" />
          <ellipse cx="24" cy="24" rx="20" ry="7.6" transform="rotate(120 24 24)" />
        </g>
        <circle cx="24" cy="24" r="4" fill="#61DAFB" />
      </svg>
    ),
    'React Native': (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <rect x="12" y="3" width="24" height="42" rx="5" fill="#20232A" stroke="#61DAFB" strokeWidth="2" />
        <g fill="none" stroke="#61DAFB" strokeWidth="1.6">
          <ellipse cx="24" cy="23" rx="10" ry="3.8" />
          <ellipse cx="24" cy="23" rx="10" ry="3.8" transform="rotate(60 24 23)" />
          <ellipse cx="24" cy="23" rx="10" ry="3.8" transform="rotate(120 24 23)" />
        </g>
        <circle cx="24" cy="23" r="2.2" fill="#61DAFB" />
        <rect x="20" y="39" width="8" height="2" rx="1" fill="#61DAFB" />
      </svg>
    ),
    Excel: (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <rect x="14" y="6" width="28" height="36" rx="3" fill="#21A366" />
        <rect x="14" y="6" width="28" height="12" rx="3" fill="#33C481" />
        <rect x="28" y="18" width="14" height="12" fill="#107C41" />
        <rect x="6" y="13" width="22" height="22" rx="3" fill="#107C41" />
        <path d="M11 18h4l2.5 4.3L20 18h4l-4.5 6 4.5 6h-4l-2.5-4.3L15 30h-4l4.5-6z" fill="#fff" />
      </svg>
    ),
    KoboToolbox: (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <g fill="none" stroke="#39B2FF" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M39 14.5Q39 6 31 6H17Q9 6 9 14V34Q9 42 17 42H31Q39 42 39 34V26" />
          <path d="M19 24L26 30.5L39.5 18" />
        </g>
      </svg>
    ),
    R: (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <ellipse cx="24" cy="21" rx="21" ry="14" fill="#9FA3AB" />
        <ellipse cx="25" cy="22" rx="15" ry="9" fill="#060a1a" />
        <path d="M16 15h14c5 0 8 2.5 8 6.5 0 3-1.8 5-4.6 5.8L38 38h-6.5l-4-10H22v10h-6zm6 4.5V24h6.5c1.8 0 3-.9 3-2.3s-1.2-2.2-3-2.2z" fill="#2165B6" />
      </svg>
    ),
    STATA: (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <rect x="4" y="4" width="40" height="40" rx="8" fill="#1A5F91" />
        <text x="24" y="33" textAnchor="middle" fontFamily="Georgia, serif" fontSize="26" fontWeight="700" fill="#fff">S</text>
      </svg>
    ),
    'Power BI': (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <rect x="26" y="6" width="12" height="36" rx="3" fill="#E8B10C" />
        <rect x="17" y="16" width="12" height="26" rx="3" fill="#F2C811" />
        <rect x="8" y="26" width="12" height="16" rx="3" fill="#FAD961" />
      </svg>
    ),
  }
  return <span className="software__logo">{logos[name]}</span>
}

export function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionTitle kicker="Introduction" title="À propos de moi" />
        <Reveal className="about__text">
          {about.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          <p className="about__location">📍 {profile.location}</p>
        </Reveal>

        <div className="services">
          {passions.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.15} className="service">
              <motion.div
                className="gradient-border"
                style={{ height: '100%' }}
                whileHover={{ scale: 1.03, rotate: -0.5 }}
                transition={{ type: 'spring', stiffness: 260, damping: 18 }}
              >
                <div className="service__inner">
                  <span className="service__icon">{PASSION_ICONS[p.icon]}</span>
                  <h3>{p.title}</h3>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>

        <div className="about__stats">
          {about.stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1} className="stat">
              <span className="stat__value">{s.value}</span>
              <span className="stat__label">{s.label}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionTitle kicker="Les technologies que j'utilise" title="Compétences" center />
        <div className="skills">
          {skillGroups.map((group, i) => (
            <Reveal key={group.category} delay={i * 0.12} className="card skill-card">
              <h3>{group.category}</h3>
              <ul className="software">
                {group.items.map((name) => (
                  <li key={name} className="software__item">
                    <TechLogo name={name} />
                    <span>{name}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionTitle kicker="Mon travail" title="Projets" />
        <div className="projects">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.12}>
              <motion.article
                className="card project"
                whileHover={{ y: -8 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                <div className={`project__cover ${p.phone ? 'project__cover--phone' : ''}`}>
                  {p.image && <img src={p.image} alt={`Aperçu : ${p.title}`} loading="lazy" />}
                  {p.phone && (
                    <div className="phone">
                      <img src={p.phone} alt={`Aperçu mobile : ${p.title}`} loading="lazy" />
                    </div>
                  )}
                  {!p.image && !p.phone && <span>{p.title[0]}</span>}
                </div>
                <div className="project__body">
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                  <ul className="chips chips--small">
                    {p.tags.map((t) => (
                      <li key={t} className="chip">
                        {t}
                      </li>
                    ))}
                  </ul>
                  {(p.github || p.demo) && (
                    <div className="project__links">
                      {p.github && (
                        <a href={p.github} target="_blank" rel="noreferrer">
                          Code ↗
                        </a>
                      )}
                      {p.demo && (
                        <a href={p.demo} target="_blank" rel="noreferrer">
                          {p.phone ? 'Télécharger l’APK ↓' : 'Voir le site ↗'}
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Experience() {
  const narrow = useIsNarrow()
  const listRef = useRef(null)
  // La ligne violette se remplit au fur et à mesure du défilement
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 75%', 'end 60%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 25 })

  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionTitle kicker="Mon parcours" title="Expérience & formation" center />
        <div className="timeline-wrap" ref={listRef}>
          <span className="timeline__track" aria-hidden="true" />
          <motion.span className="timeline__progress" style={{ scaleY: progress }} aria-hidden="true" />
          <ol className="timeline">
            {experience.map((e, i) => (
              <TimelineItem key={e.role + e.period} item={e} index={i} narrow={narrow} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

export function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionTitle kicker="Travaillons ensemble" title="Contact" />
        <Reveal className="contact">
          <p>
            Un projet, une opportunité ou simplement une question ? Écris-moi, je
            réponds rapidement.
          </p>
          <a href={`mailto:${profile.email}`} className="btn btn--primary">
            {profile.email}
          </a>
          <ul className="contact__socials">
            {profile.socials.map((s) => (
              <li key={s.label}>
                <a href={s.url} target="_blank" rel="noreferrer">
                  {s.label} ↗
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

const YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        © {YEAR} {profile.fullName}. Fait avec React.
      </div>
    </footer>
  )
}
