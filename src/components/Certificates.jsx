import { AnimatePresence, motion } from 'framer-motion'
import { useCallback, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { certificates, profile } from '../data/portfolio.js'
import Icon from './Icons.jsx'
import { SectionTitle } from './ui.jsx'

const src = (file, thumb) => `${import.meta.env.BASE_URL}certificates/${file}${thumb ? '-thumb' : ''}.jpg`

function Lightbox({ index, onClose, onStep }) {
  const c = certificates[index]

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onStep(1)
      if (e.key === 'ArrowLeft') onStep(-1)
    }
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.body.classList.add('certbox-open')
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
      document.body.classList.remove('certbox-open')
    }
  }, [onClose, onStep])

  return (
    <motion.div
      className="certbox"
      role="dialog"
      aria-modal="true"
      aria-label={c.title}
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <button className="certbox__btn certbox__close" onClick={onClose} aria-label="Close">
        ✕
      </button>
      <button className="certbox__btn certbox__prev" onClick={(e) => (e.stopPropagation(), onStep(-1))} aria-label="Previous certificate">
        ‹
      </button>
      <AnimatePresence mode="wait">
        <motion.figure
          key={c.file}
          className="certbox__fig"
          onClick={(e) => e.stopPropagation()}
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <img src={src(c.file)} alt={`${c.title}, awarded to ${profile.name} by ${c.issuer}`} />
          <figcaption>
            <strong>{c.title}</strong>
            <span>
              {c.issuer} · {c.date}
            </span>
            <span className="certbox__links">
              <a href={src(c.file)} target="_blank" rel="noreferrer">
                Open full size <Icon name="external" />
              </a>
              {c.verify && (
                <a href={c.verify} target="_blank" rel="noreferrer">
                  Verify online <Icon name="external" />
                </a>
              )}
            </span>
          </figcaption>
        </motion.figure>
      </AnimatePresence>
      <button className="certbox__btn certbox__next" onClick={(e) => (e.stopPropagation(), onStep(1))} aria-label="Next certificate">
        ›
      </button>
    </motion.div>
  )
}

export default function Certificates() {
  const [open, setOpen] = useState(null)
  const close = useCallback(() => setOpen(null), [])
  const step = useCallback((d) => setOpen((i) => (i + d + certificates.length) % certificates.length), [])

  return (
    <section id="certificates" className="section certs">
      <SectionTitle
        eyebrow="📜 Proof of Work"
        title="MY CERTIFICATES"
        subtitle={`${certificates.length} original certificates awarded to ${profile.name}. Tap any one to see it in full.`}
      />
      <div className="certs__grid">
        {certificates.map((c, i) => (
          <motion.button
            key={c.file}
            className="cert glass"
            onClick={() => setOpen(i)}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -8 }}
          >
            <span className="cert__img">
              <img src={src(c.file, true)} alt="" loading="lazy" />
              <span className="cert__zoom">
                <Icon name="sparkles" /> View certificate
              </span>
            </span>
            <span className="cert__tag">{c.tag}</span>
            <strong className="cert__title">{c.title}</strong>
            <span className="cert__meta">{c.issuer}</span>
            <span className="cert__date">{c.date}</span>
          </motion.button>
        ))}
      </div>
      {createPortal(<AnimatePresence>{open !== null && <Lightbox index={open} onClose={close} onStep={step} />}</AnimatePresence>, document.body)}
    </section>
  )
}
