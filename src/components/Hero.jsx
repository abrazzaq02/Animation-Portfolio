import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { profile } from '../data/portfolio.js'
import { useMood } from '../context/MoodContext.jsx'
import Girl from './Girl.jsx'
import { AnimatedText, Button } from './ui.jsx'
import Icon from './Icons.jsx'

const STACK = [
  ['html', 'HTML'],
  ['css', 'CSS'],
  ['js', 'JavaScript'],
  ['python', 'Python'],
  ['java', 'Java'],
  ['c', 'C'],
]

const CODE = [
  { t: 'const ', c: 'k' },
  { t: 'me', c: 'v' },
  { t: ' = {\n', c: 'p' },
  { t: '  name', c: 'v' },
  { t: ': ', c: 'p' },
  { t: `'${profile.name}'`, c: 's' },
  { t: ',\n', c: 'p' },
  { t: '  loves', c: 'v' },
  { t: ': [', c: 'p' },
  { t: "'code'", c: 's' },
  { t: ', ', c: 'p' },
  { t: "'design'", c: 's' },
  { t: ', ', c: 'p' },
  { t: "'hackathons'", c: 's' },
  { t: '],\n', c: 'p' },
  { t: '  mood', c: 'v' },
  { t: ': ', c: 'p' },
  { t: "'✨ curious'", c: 's' },
  { t: '\n};\n', c: 'p' },
  { t: 'me', c: 'v' },
  { t: '.', c: 'p' },
  { t: 'build', c: 'f' },
  { t: '(', c: 'p' },
  { t: "'something useful'", c: 's' },
  { t: ');', c: 'p' },
]
const FULL = CODE.reduce((n, s) => n + s.t.length, 0)

/** Code editor window that types itself out, pauses, then restarts. */
function TypingCode() {
  const [n, setN] = useState(0)
  useEffect(() => {
    const t = setTimeout(() => setN((v) => (v >= FULL + 40 ? 0 : v + 1)), n >= FULL ? 70 : 55)
    return () => clearTimeout(t)
  }, [n])
  let left = Math.min(n, FULL)
  return (
    <pre className="code-win__body">
      {CODE.map((s, i) => {
        if (left <= 0) return null
        const part = s.t.slice(0, left)
        left -= s.t.length
        return (
          <span key={i} className={`tok-${s.c}`}>
            {part}
          </span>
        )
      })}
      <span className="caret" />
    </pre>
  )
}

function DeskScene() {
  const { mood } = useMood()
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 60, damping: 15 })
  const sy = useSpring(my, { stiffness: 60, damping: 15 })
  const back = { x: useTransform(sx, (v) => v * -12), y: useTransform(sy, (v) => v * -12) }
  const mid = { x: useTransform(sx, (v) => v * 8), y: useTransform(sy, (v) => v * 8) }
  const front = { x: useTransform(sx, (v) => v * 20), y: useTransform(sy, (v) => v * 20) }

  useEffect(() => {
    const onMove = (e) => {
      mx.set(e.clientX / window.innerWidth - 0.5)
      my.set(e.clientY / window.innerHeight - 0.5)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [mx, my])

  return (
    <motion.div
      className="desk"
      initial={{ opacity: 0, scale: 0.85, y: 40 }}
      viewport={{ once: true, amount: 0.3 }} whileInView={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div className="desk__halo" style={back} />
      <div className="desk__ring" aria-hidden="true">
        <span>✦</span>
        <span>♥</span>
        <span>{'</>'}</span>
      </div>

      {/* floating code editor */}
      <motion.div className="code-win glass" style={back}>
        <div className="code-win__bar">
          <i /> <i /> <i />
          <span>me.js</span>
        </div>
        <TypingCode />
      </motion.div>

      {/* floating chips */}
      <motion.div className="desk__chip desk__chip--1 glass" style={front}>
        <span>💡</span> Idea → Code
      </motion.div>
      <motion.div className="desk__chip desk__chip--2 glass" style={front}>
        <span>🐞</span> 0 bugs <small>(today)</small>
      </motion.div>

      {/* the student */}
      <motion.div className="desk__girl" style={mid}>
        <Girl pose="sit" mood={mood} />
        <div className={`desk__thought ${mood !== 'idle' ? 'is-on' : ''}`}>♥</div>
      </motion.div>

      {/* desk & gadgets */}
      <div className="desk__table">
        <svg className="laptop" viewBox="0 0 220 150" aria-hidden="true">
          <defs>
            <linearGradient id="lid" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#D9EDE7" />
            </linearGradient>
          </defs>
          <rect x="22" y="6" width="176" height="118" rx="12" fill="url(#lid)" stroke="#B4E1D4" strokeWidth="3" />
          <path
            className="laptop__logo"
            d="M110 82 C96 72 88 64 88 55 a10 10 0 0 1 22 -3 a10 10 0 0 1 22 3 c0 9 -8 17 -22 27z"
            fill="#9ADDC9"
          />
          <text x="110" y="108" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="9" fill="#77B5A2">
            {'<hello, world/>'}
          </text>
          <path d="M4 128 h212 l-10 14 h-192 z" fill="#CFEEE5" stroke="#B4E1D4" strokeWidth="2" />
          {/* stickers */}
          <circle cx="50" cy="30" r="9" fill="#E0F4EE" stroke="#B4E1D4" />
          <text x="50" y="34" textAnchor="middle" fontSize="10">⭐</text>
          <rect x="160" y="22" width="22" height="14" rx="4" fill="#E0F4EE" stroke="#B4E1D4" />
          <text x="171" y="32" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="7" fill="#61A792">{'{ }'}</text>
        </svg>

        {/* mug with steam */}
        <div className="mug">
          <div className="mug__steam">
            <i />
            <i />
            <i />
          </div>
          <div className="mug__cup">☕</div>
        </div>

        {/* mouse with click pulse */}
        <div className="mouse" aria-hidden="true">
          <div className="mouse__body">
            <span className="mouse__wheel" />
          </div>
          <span className="mouse__click" />
        </div>

        {/* plant */}
        <div className="plant" aria-hidden="true">🪴</div>
      </div>
    </motion.div>
  )
}

const WORDS = ['Learn.', 'Build.', 'Pitch.', 'Repeat.']

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const textY = useTransform(scrollYProgress, [0, 1], [0, 140])
  const fade = useTransform(scrollYProgress, [0.45, 0.95], [1, 0])

  const scrollTo = (id) => (e) => {
    e.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="home" className="hero" ref={ref}>
      <div className="hero__aurora" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <motion.div className="hero__text" style={{ y: textY, opacity: fade }}>
        <motion.span
          className="hero__badge glass"
          initial={{ opacity: 0, y: 20 }}
          viewport={{ once: true, amount: 0.3 }} whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          {profile.photo ? <img className="hero__avatar" src={profile.photo} alt="" /> : <span className="dot" />} Open to internships
          and collaborations
        </motion.span>

        <h1 className="hero__title">
          <AnimatedText text="HELLO, I'M" className="hero__title-1" delay={0.2} stagger={0.04} />
          <AnimatedText text={profile.name} className="hero__title-2 gradient-text" delay={0.55} stagger={0.05} />
          <AnimatedText text={profile.role.toUpperCase()} className="hero__title-3" delay={1.05} stagger={0.025} />
        </h1>

        <motion.p
          className="hero__name"
          initial={{ opacity: 0, x: -20 }}
          viewport={{ once: true, amount: 0.3 }} whileInView={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.5 }}
        >
          <span className="hero__wave">👋</span> Thanks for stopping by my <strong>little corner</strong> of the internet
        </motion.p>

        <motion.p
          className="hero__subtitle"
          initial={{ opacity: 0, y: 16 }}
          viewport={{ once: true, amount: 0.3 }} whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.65 }}
        >
          {profile.subtitle.split('|').map((part, i, arr) => (
            <span key={i}>
              {part.trim()}
              {i < arr.length - 1 && <em> | </em>}
            </span>
          ))}
        </motion.p>

        <div className="hero__mantra" aria-label="Learn. Build. Pitch. Repeat.">
          {WORDS.map((w, i) => (
            <motion.span
              key={w}
              initial={{ opacity: 0, y: 20 }}
              viewport={{ once: true, amount: 0.3 }} whileInView={{ opacity: 1, y: [0, -8, 0] }}
              transition={{
                opacity: { delay: 0.2 + i * 0.15 },
                y: { delay: 0.2 + i * 0.15, duration: 2.4, repeat: Infinity, repeatDelay: 0.6 + i * 0.1, ease: 'easeInOut' },
              }}
            >
              {w}
            </motion.span>
          ))}
        </div>

        <motion.div
          className="hero__cta"
          initial={{ opacity: 0, y: 20 }}
          viewport={{ once: true, amount: 0.3 }} whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.0 }}
        >
          <Button href="#projects" onClick={scrollTo('projects')}>
            Explore My Work <span aria-hidden>→</span>
          </Button>
          <Button href="#contact" variant="ghost" onClick={scrollTo('contact')} mood="wave">
            Contact Me <span aria-hidden>💌</span>
          </Button>
          <Button href={profile.cv} variant="ghost" target="_blank" rel="noreferrer" mood="wave">
            <Icon name="pdf" /> View CV
          </Button>
        </motion.div>

        <motion.div
          className="hero__links"
          initial={{ opacity: 0, y: 20 }}
          viewport={{ once: true, amount: 0.3 }} whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.1 }}
        >
          <a className="hero__link glass" href={`mailto:${profile.email}`}>
            <Icon name="mail" /> {profile.email}
          </a>
          <a className="hero__link glass" href={profile.socials.linkedin} target="_blank" rel="noreferrer">
            <Icon name="linkedin" /> linkedin.com/in/aaishakalwar
          </a>
          {profile.socials.instagram && (
            <a className="hero__link glass" href={profile.socials.instagram} target="_blank" rel="noreferrer">
              <Icon name="instagram" /> @aaisha.rehman_
            </a>
          )}
        </motion.div>

        <motion.div
          className="hero__stack"
          initial={{ opacity: 0, y: 20 }}
          viewport={{ once: true, amount: 0.3 }} whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.2 }}
        >
          <span className="hero__stack-label">My stack</span>
          <ul>
            {STACK.map(([icon, label], i) => (
              <motion.li
                key={label}
                title={label}
                whileHover={{ y: -6, rotate: i % 2 ? 8 : -8, scale: 1.12 }}
                style={{ animationDelay: `${i * 0.35}s` }}
              >
                <Icon name={icon} />
                <span className="hero__tip">{label}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </motion.div>

      <DeskScene />

      <a href="#about" className="hero__scroll" onClick={scrollTo('about')} aria-label="Scroll to About section">
        <span className="hero__scroll-mouse">
          <i />
        </span>
        scroll
      </a>
    </section>
  )
}
