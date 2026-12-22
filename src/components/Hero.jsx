import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { profile } from '../data'

// Effet machine à écrire qui fait défiler les rôles.
function useTypewriter(words, speed = 80, pause = 1600) {
  const [text, setText] = useState('')
  const [index, setIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const word = words[index % words.length]
    let timeout
    if (!deleting && text === word) {
      timeout = setTimeout(() => setDeleting(true), pause)
    } else if (deleting && text === '') {
      timeout = setTimeout(() => {
        setDeleting(false)
        setIndex((i) => i + 1)
      }, 300)
    } else {
      timeout = setTimeout(
        () => setText(word.slice(0, text.length + (deleting ? -1 : 1))),
        deleting ? speed / 2 : speed,
      )
    }
    return () => clearTimeout(timeout)
  }, [text, deleting, index, words, speed, pause])

  return text
}

// Faisceaux de lignes ondulées (arrière-plan décoratif).
function waveFamily(count, build) {
  return Array.from({ length: count }, (_, i) => build(i))
}

const WAVES_A = waveFamily(34, (i) => {
  const t = i * 14
  return `M ${900 + t} 1000 C ${1050 + t} ${620 - t}, ${1500 - t / 2} ${520 + t / 3}, ${1300 - t} ${180 + t / 2} S ${1500 + t / 3} ${-60 + t}, ${1700} ${120 + t}`
})

const WAVES_B = waveFamily(26, (i) => {
  const t = i * 16
  return `M -200 ${380 + t} C ${120 + t / 2} ${200 + t}, ${360 - t / 3} ${780 - t / 2}, ${620 + t / 2} ${560 + t / 4} S ${880} ${120 + t}, ${700 - t} -100`
})

function Waves() {
  return (
    <svg className="hero__waves" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g className="waves-a">
        {WAVES_A.map((d, i) => (
          <path key={i} d={d} opacity={0.12 + (i / WAVES_A.length) * 0.5} />
        ))}
      </g>
      <g className="waves-b">
        {WAVES_B.map((d, i) => (
          <path key={i} d={d} opacity={0.05 + (i / WAVES_B.length) * 0.18} />
        ))}
      </g>
    </svg>
  )
}

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: 'easeOut' },
})

export default function Hero() {
  const role = useTypewriter(profile.roles)

  return (
    <section id="top" className="hero">
      <Waves />

      <div className="container hero__layout">
      <div className="hero__content">
        <div className="hero__line" aria-hidden="true">
          <span className="hero__line-dot" />
          <span className="hero__line-bar" />
        </div>
        <div>
        <motion.p className="hero__badge" {...fadeUp(0.1)}>
          <span className="dot" /> Disponible pour de nouveaux projets
        </motion.p>

        <motion.h1 {...fadeUp(0.25)}>
          Salut, je suis <span className="accent">{profile.heroName}</span>
        </motion.h1>

        <motion.p className="hero__role" {...fadeUp(0.4)}>
          {role}
          <span className="caret">|</span>
        </motion.p>

        <motion.p className="hero__tagline" {...fadeUp(0.55)}>
          {profile.tagline}
        </motion.p>

        <motion.div className="hero__actions" {...fadeUp(0.7)}>
          <a href="#projects" className="btn btn--primary">
            Voir mes projets
          </a>
          <a href="#contact" className="btn btn--ghost">
            Me contacter
          </a>
        </motion.div>
        </div>
      </div>

      <motion.figure
        className="hero__photo"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
      >
        <div className="hero__photo-frame">
          <img src={profile.photo} alt={`Photo de ${profile.fullName}`} />
        </div>
        <figcaption>{profile.fullName}</figcaption>
      </motion.figure>
      </div>

      <a href="#about" className="scroll-hint" aria-label="Défiler vers le bas">
        <span />
      </a>
    </section>
  )
}
