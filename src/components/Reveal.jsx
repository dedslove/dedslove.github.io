import { motion } from 'motion/react'

// Fait apparaître son contenu en fondu quand il entre à l'écran.
export default function Reveal({ children, delay = 0, y = 30, className, as = 'div' }) {
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
    >
      {children}
    </Tag>
  )
}

export function SectionTitle({ kicker, title, center = false }) {
  return (
    <Reveal className={`section-title ${center ? 'section-title--center' : ''}`}>
      <p className="kicker">{kicker}</p>
      <h2>{title}.</h2>
    </Reveal>
  )
}
