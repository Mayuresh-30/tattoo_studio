import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import type { MotionValue } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import type { FormEvent, ReactNode } from 'react'
import { buildWhatsAppUrl, featuredGalleryImages, galleryCategories, galleryImages, portfolio, studio, studioLinks } from '../config/studio'
import type { GalleryCategory, GalleryImage } from '../config/studio'
import { DynamicAtmosphere, FloatingSocialButtons, GlassNavbar, WhatsAppCTA } from '../components/StudioChrome'

function SectionHeading({ number, title, aside }: { number: string; title: ReactNode; aside?: string }) {
  return (
    <header className="section-heading">
      <p className="section-index"><span>{number}</span> {aside}</p>
      <h2>{title}</h2>
    </header>
  )
}

function LandingIntro() {
  const [active, setActive] = useState(true)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setActive(false)
      return
    }
    const timeout = window.setTimeout(() => setActive(false), 1450)
    return () => window.clearTimeout(timeout)
  }, [])

  if (!active) return null
  return (
    <div className="landing-intro" aria-hidden="true">
      <img className="landing-logo" src={studio.logo} alt="" />
      <div className="landing-lines"><i /><i /><i /></div>
      <div className="landing-count">093</div>
    </div>
  )
}

function Hero() {
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReducedMotion(mediaQuery.matches)
    mediaQuery.addEventListener('change', update)
    return () => mediaQuery.removeEventListener('change', update)
  }, [])

  return (
    <section className="hero-root" id="top" data-atmosphere="hero" aria-labelledby="hero-title">
      <LandingIntro />
      <div className="hero-portrait" aria-hidden="true">
        <video
          key={reducedMotion ? 'reduced-motion' : 'motion'}
          src={encodeURI(studio.heroVideo)}
          poster={reducedMotion ? portfolio[0].src : undefined}
          autoPlay={!reducedMotion}
          loop={!reducedMotion}
          muted
          playsInline
          preload="metadata"
        />
      </div>
      <div className="hero-noise" aria-hidden="true" />
      <div className="hero-content">
        <p className="hero-kicker"><span>Independent tattoo studio</span><b>Chikhli · Maharashtra</b></p>
        <h1 id="hero-title"><span>INK</span><em>WITH</em><strong>INTENT</strong></h1>
        <p className="hero-description">Custom tattoos drawn for the body,<br />the moment and the life around them.</p>
        <div className="hero-actions">
          <WhatsAppCTA className="hero-primary">Start a project</WhatsAppCTA>
          {!studioLinks.whatsapp && <a className="hero-primary" href="#enquire">Start a project</a>}
          <a className="hero-secondary" href="#gallery"><span>Selected work</span><i aria-hidden="true">↓</i></a>
        </div>
      </div>
      <div className="hero-seal" aria-hidden="true">
        <svg viewBox="0 0 180 180">
          <defs><path id="seal-path" d="M90,90 m-66,0 a66,66 0 1,1 132,0 a66,66 0 1,1 -132,0" /></defs>
          <text><textPath href="#seal-path">CUSTOM TATTOO · CHIKHLI · CUSTOM TATTOO · </textPath></text>
        </svg>
        <img className="hero-seal-logo" src={studio.logo} alt="" />
      </div>
      <div className="hero-side-mark" aria-hidden="true">EST. DEMO / 093</div>
    </section>
  )
}

function AboutStudio() {
  return (
    <section className="manifesto section-shell" id="about" data-atmosphere="studio">
      <div className="manifesto-kicker"><span>05</span><b>About the studio</b></div>
      <div className="manifesto-grid">
        <h2>Every mark<br />starts as<br /><em>a conversation.</em></h2>
        <div className="manifesto-copy">
          <p>We take the time to understand the idea, placement and reason behind it. The result is not a borrowed image. It is an original composition made to live naturally on the body.</p>
          <a className="line-link" href="#enquire">Discuss your idea <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </section>
  )
}

function GalleryBubbleCard({
  image,
  index,
  galleryProgress,
  reducedMotion,
  onSelect,
}: {
  image: GalleryImage
  index: number
  galleryProgress: MotionValue<number>
  reducedMotion: boolean
  onSelect: (imageId: string) => void
}) {
  const start = index * 0.27
  const range = [start, start + 0.055, start + 0.11, start + 0.2, start + 0.3]
  const x = useTransform(galleryProgress, range, ['55vw', '18vw', '0vw', '0vw', '-45vw'])
  const y = useTransform(galleryProgress, range, ['45vh', '14vh', '0vh', '0vh', '-28vh'])
  const rotate = useTransform(galleryProgress, range, [4, 1, 0, 0, -4])
  const scale = useTransform(galleryProgress, range, [0.65, 0.94, 1, 1, 0.78])
  const opacity = useTransform(galleryProgress, range, [0, 0.8, 1, 1, 0])

  return (
    <motion.button
      className="gallery-bubble-card"
      type="button"
      style={reducedMotion ? undefined : { x, y, rotate, scale, opacity, zIndex: index + 1 }}
      onClick={() => onSelect(image.id)}
      aria-label={`View ${image.title} in the gallery`}
    >
      <span className="gallery-bubble-frame">
        <img src={image.src} alt={image.alt} loading="lazy" />
        <span className="gallery-bubble-shade" aria-hidden="true" />
        <span className="gallery-bubble-copy">
          <small>{image.category}</small>
          <b>{image.title}</b>
          <span>{image.description}</span>
        </span>
        <span className="gallery-bubble-open" aria-hidden="true">↗</span>
      </span>
    </motion.button>
  )
}

function Portfolio() {
  const [galleryOpen, setGalleryOpen] = useState(false)
  const [initialImageId, setInitialImageId] = useState<string | null>(null)
  const [activeSlide, setActiveSlide] = useState(0)
  const scrollTrack = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: scrollTrack, offset: ['start start', 'end end'] })
  const galleryProgress = useSpring(scrollYProgress, { stiffness: 180, damping: 32, restDelta: 0.001 })
  const reducedMotion = useReducedMotion()
  const progressScale = useTransform(galleryProgress, [0, 1], [0, 1])
  const viewAllOpacity = useTransform(galleryProgress, [0.82, 0.93, 1], [0, 1, 1])
  const viewAllScale = useTransform(galleryProgress, [0.82, 0.93, 1], [0.85, 1, 1])
  const viewAllY = useTransform(galleryProgress, [0.82, 0.93, 1], ['3rem', '0rem', '0rem'])
  const activeImage = featuredGalleryImages[activeSlide] ?? featuredGalleryImages[0]
  const orbitLabels = ['Test 01', 'Test 02', 'Test 03', 'Test 04', 'Test 05', 'Test 06', 'Test 07'] as const
  const closeGallery = useCallback(() => setGalleryOpen(false), [])
  const openGallery = useCallback((imageId?: string) => {
    setInitialImageId(imageId ?? null)
    setGalleryOpen(true)
  }, [])

  useMotionValueEvent(galleryProgress, 'change', (value) => {
    const nextSlide = Math.min(galleryCategories.length - 1, Math.floor(value * galleryCategories.length))
    setActiveSlide((currentSlide) => currentSlide === nextSlide ? currentSlide : nextSlide)
  })

  return (
    <section className="portfolio section-shell" id="gallery" data-atmosphere="portfolio">
      <SectionHeading number="01" aside="Three expressions / selected work" title={<>The<br /><em>gallery.</em></>} />
      <div className={`gallery-scroll-track ${reducedMotion ? 'gallery-scroll-track-static' : ''}`} ref={scrollTrack}>
        <div className="gallery-sticky-stage">
          <aside className="gallery-copy-panel" aria-live="polite">
            <div className="gallery-copy-progress" aria-hidden="true">
              <motion.span className="gallery-copy-progress-fill" style={{ scaleY: progressScale }} />
            </div>
            <AnimatePresence mode="wait" initial={false}>
              {activeImage && (
                <motion.div
                  className="gallery-copy-content"
                  key={activeImage.id}
                  initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -14 }}
                  transition={{ duration: reducedMotion ? 0 : 0.32, ease: [0.16, 0.76, 0.24, 1] }}
                >
                  <p className="gallery-copy-count">0{activeSlide + 1} <span>/ 0{galleryCategories.length}</span></p>
                  <p className="gallery-copy-category">{activeImage.category}</p>
                  <h3>{activeImage.title}</h3>
                  <p className="gallery-copy-description">{activeImage.description}</p>
                  <span className="gallery-copy-hint">Scroll to explore <i aria-hidden="true">↓</i></span>
                </motion.div>
              )}
            </AnimatePresence>
          </aside>

          <div className="gallery-bubble-stage">
            {featuredGalleryImages.map((image, index) => (
              <GalleryBubbleCard
                galleryProgress={galleryProgress}
                image={image}
                index={index}
                key={image.id}
                reducedMotion={reducedMotion === true}
                onSelect={openGallery}
              />
            ))}
            {!reducedMotion && (
              <motion.div
                className="gallery-orbit-entrance"
                style={{ opacity: viewAllOpacity, scale: viewAllScale }}
                aria-hidden="true"
              >
                <div className="gallery-orbit-ring">
                  {orbitLabels.map((label) => (
                    <span className="gallery-orbit-node" key={label}>
                      <span className="gallery-orbit-label">{label}</span>
                    </span>
                  ))}
                </div>
              </motion.div>
            )}
            <motion.button
              className="gallery-view-all-button"
              type="button"
              style={reducedMotion ? undefined : { opacity: viewAllOpacity, scale: viewAllScale, y: viewAllY }}
              onClick={() => openGallery()}
            >
              <span>Explore all works</span>
              <b>{String(galleryImages.length).padStart(2, '0')} images</b>
              <i aria-hidden="true">↗</i>
            </motion.button>
          </div>
        </div>
      </div>
      <p className="portfolio-note">Supplied imagery is used only as a visual reference. Replace with verified artist work before publication.</p>
      <GalleryDialog isOpen={galleryOpen} initialImageId={initialImageId} onClose={closeGallery} />
    </section>
  )
}

const serviceShowcaseItems = [
  {
    number: '01',
    eyebrow: 'TATTOO ART',
    title: 'Art, made for you.',
    copy: 'Custom artwork shaped around your idea, placement and scale.',
    image: '/images/images.jpeg',
    alt: 'Detailed blackwork tattoo running down a forearm',
    imageLabel: 'Custom composition',
    detail: 'DESIGN · PLACEMENT · DETAIL',
    highlights: ['Original artwork', 'Placement-aware design', 'Scale and detail planned'],
    actionLabel: 'Explore tattoo work',
    actionHref: '#gallery',
  },
  {
    number: '02',
    eyebrow: 'PIERCING',
    title: 'Precision in every detail.',
    copy: 'Thoughtful placement and clear guidance for a considered choice.',
    image: '/images/piercing1.webp',
    alt: 'A close-up of an ear with several small stud piercings',
    imageLabel: 'Placement study',
    detail: 'PLACEMENT · CARE · GUIDANCE',
    highlights: ['Thoughtful placement', 'Jewellery options discussed', 'Aftercare guidance'],
    actionLabel: 'Explore piercing work',
    actionHref: '#gallery',
  },
  {
    number: '03',
    eyebrow: 'LASER REMOVAL',
    title: 'A considered next step.',
    copy: 'Explore suitability, aftercare and expected sessions in a consultation.',
    image: '/images/What-Is-Laser-Tattoo-Removal.webp',
    alt: 'Laser treatment applied to an arm tattoo during a removal session',
    imageLabel: 'Laser treatment',
    detail: 'CONSULT · PLAN · TREATMENT',
    highlights: ['Suitability consultation', 'Session expectations', 'Aftercare planning'],
    actionLabel: 'Book a consultation',
    actionHref: '#enquire',
  },
] as const

function Services() {
  return (
    <section className="styles-section section-shell" id="services" data-atmosphere="styles">
      <SectionHeading number="02" aside="Studio services / three directions" title={<>The art<br /><em>of change.</em></>} />
      <div className="service-showcase">
        {serviceShowcaseItems.map((service) => (
          <article className="service-row" key={service.number} aria-labelledby={`service-title-${service.number}`}>
            <header className="service-row-intro">
              <p className="service-row-eyebrow"><span>{service.number}</span> / {service.eyebrow}</p>
              <h3 id={`service-title-${service.number}`}>{service.title}</h3>
            </header>
            <a className="service-row-image" href="#gallery" aria-label={`Explore gallery: ${service.imageLabel}`}>
              <img src={service.image} alt={service.alt} loading="lazy" decoding="async" />
              <span className="service-row-badge">{service.imageLabel}</span>
              <span className="service-row-caption">{service.detail}</span>
            </a>
            <p className="service-row-copy">{service.copy}</p>
            <div className="service-row-details">
              <p className="service-row-details-label">IN FOCUS</p>
              <ul>
                {service.highlights.map((highlight) => (
                  <li key={highlight}><span aria-hidden="true">—</span>{highlight}</li>
                ))}
              </ul>
              <a className="service-row-link" href={service.actionHref}>
                {service.actionLabel}<span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
        ))}
      </div>
      <div className="styles-deck">
        <p>Style gives us a starting language, not a box to work inside.</p>
        <div>
          <span>Every direction is adapted</span>
          <b>By placement · scale · skin</b>
        </div>
      </div>
      <div className="style-list">
        {studio.styles.map((style) => (
          <article key={style.number}>
            <span>{style.number}</span>
            <h3>{style.title}</h3>
            <p>{style.detail}</p>
            <i aria-hidden="true">↗</i>
          </article>
        ))}
      </div>
    </section>
  )
}

function Artist() {
  return (
    <section className="artist-section section-shell" id="artist" data-atmosphere="artist">
      <div className="artist-heading">
        <p className="artist-index">04 / The hand</p>
        <h2>Meet the<br /><em>artists.</em></h2>
        <p>Different strengths. One shared standard: thoughtful placement, clear communication and work made specifically for the person receiving it.</p>
        <a className="line-link" href="#enquire">Start with an artist <span aria-hidden="true">↗</span></a>
      </div>
      <div className="artist-team">
        {studio.demoArtists.map((artist, index) => (
          <article className="demo-artist" key={artist.name}>
            <div className="demo-artist-image">
              <img src={artist.image} alt={`Demo visual reference for ${artist.name}`} loading="lazy" />
              <span>0{index + 1}</span>
            </div>
            <div className="demo-artist-meta"><div><h3>{artist.name}</h3><p>{artist.role}</p></div><i aria-hidden="true">↗</i></div>
            <small>Demo profile — replace before publication</small>
          </article>
        ))}
      </div>
    </section>
  )
}

function WhyChooseStudio() {
  return (
    <section className="why-choose-section section-shell" data-atmosphere="why-us">
      <SectionHeading number="03" aside="The studio / our approach" title={<>Why choose<br /><em>our studio?</em></>} />
      <div className="why-choose-grid">
        {studio.whyChooseUs.map((reason) => (
          <article className="why-choose-card" key={reason.number}>
            <span>{reason.number}</span>
            <h3>{reason.title}</h3>
            <p>{reason.detail}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function CustomerReviews() {
  return (
    <section className="reviews-section section-shell" id="reviews" data-atmosphere="reviews">
      <SectionHeading number="06" aside="Customer reviews" title={<>Client<br /><em>stories.</em></>} />
      <div className="reviews-message">
        <span aria-hidden="true">“</span>
        <div>
          <h3>Verified client feedback belongs here.</h3>
          <p>Customer reviews have not been supplied for this demo. Add approved, verified feedback before publication.</p>
        </div>
      </div>
    </section>
  )
}

function FAQ() {
  return (
    <section className="faq-section section-shell" id="faq" data-atmosphere="faq">
      <SectionHeading number="07" aside="Common questions" title={<>Before you<br /><em>begin.</em></>} />
      <div className="faq-list">
        {studio.faqs.map((faq) => (
          <details key={faq.question}>
            <summary>{faq.question}<i aria-hidden="true">+</i></summary>
            <p>{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

function Enquiry() {
  const [status, setStatus] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.reportValidity()) return
    const data = new FormData(form)
    const value = (name: string) => String(data.get(name) ?? '').trim()
    const message = [
      'Hello! I would like to enquire about getting a tattoo.',
      '',
      `Name: ${value('name')}`,
      `My WhatsApp Number: ${value('phone')}`,
      `Tattoo Idea: ${value('idea')}`,
      `Style: ${value('style') || 'Still exploring'}`,
      `Placement: ${value('placement')}`,
      `Approximate Size: ${value('size')}`,
      `Preferred Date: ${value('date') || 'Flexible'}`,
      `Additional Details: ${value('additional') || 'Not provided'}`,
      '',
      'Please share the details and appointment availability.',
    ].join('\n')
    setStatus('Opening WhatsApp. Review the prepared message, then press Send.')
    window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer')
  }

  return (
    <section className="enquiry-section section-shell" id="enquire" data-atmosphere="enquiry">
      <div className="enquiry-heading">
        <p>08 / Appointment form</p>
        <h2>Make the first<br /><em>move.</em></h2>
      </div>
      <form className="enquiry-form" onSubmit={handleSubmit}>
        <div className="form-grid">
          <label>Full name<input name="name" autoComplete="name" required placeholder="Your name" /></label>
          <label>WhatsApp number<input name="phone" type="tel" autoComplete="tel" required minLength={7} placeholder="+91..." /></label>
        </div>
        <label>Tattoo idea<textarea name="idea" required rows={4} placeholder="Describe the subject, meaning or visual direction..." /></label>
        <div className="form-grid">
          <label>Style<select name="style" defaultValue=""><option value="">Choose a style</option>{studio.styles.map((style) => <option key={style.number}>{style.title}</option>)}</select></label>
          <label>Body placement<input name="placement" required placeholder="Forearm, back, rib..." /></label>
        </div>
        <div className="form-grid">
          <label>Approximate size<input name="size" required placeholder="10 cm / palm-sized" /></label>
          <label>Preferred date <small>Optional</small><input name="date" type="date" /></label>
        </div>
        <label>Additional details <small>Optional</small><textarea name="additional" rows={3} placeholder="References, timing or anything else..." /></label>
        <button className="enquiry-button" type="submit"><span>Send on WhatsApp</span><i aria-hidden="true">↗</i></button>
        <p className="form-status" aria-live="polite">{status || 'This prepares a WhatsApp message. Nothing is booked or stored automatically.'}</p>
      </form>
    </section>
  )
}

function ImageLightbox({
  images,
  index,
  onChange,
}: {
  images: readonly GalleryImage[]
  index: number
  onChange: (index: number) => void
}) {
  const reducedMotion = useReducedMotion()
  const item = images[index]
  const touchStartX = useRef<number | null>(null)

  if (!item) return null

  return (
    <div className="gallery-modal-viewer">
      <button
        className="gallery-modal-arrow gallery-modal-arrow-previous"
        type="button"
        onClick={() => onChange((index + images.length - 1) % images.length)}
        aria-label="Previous image"
      >
        ←
      </button>
      <div
        className="gallery-modal-image-area"
        onTouchStart={(event) => { touchStartX.current = event.changedTouches.item(0)?.clientX ?? null }}
        onTouchEnd={(event) => {
          const touch = event.changedTouches.item(0)
          if (!touch || touchStartX.current === null) return
          const distance = touch.clientX - touchStartX.current
          if (Math.abs(distance) > 48) onChange((index + (distance < 0 ? 1 : images.length - 1)) % images.length)
          touchStartX.current = null
        }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.img
            className="gallery-modal-image"
            key={item.id}
            src={item.src}
            alt={item.alt}
            initial={reducedMotion ? false : { opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.24, ease: [0.16, 0.76, 0.24, 1] }}
          />
        </AnimatePresence>
        <div className="gallery-modal-caption">
          <small>{item.category}</small>
          <h2>{item.title}</h2>
          <p>{item.description}</p>
        </div>
      </div>
      <button
        className="gallery-modal-arrow gallery-modal-arrow-next"
        type="button"
        onClick={() => onChange((index + 1) % images.length)}
        aria-label="Next image"
      >
        →
      </button>
    </div>
  )
}

function GalleryDialog({
  isOpen,
  initialImageId,
  onClose,
}: {
  isOpen: boolean
  initialImageId: string | null
  onClose: () => void
}) {
  const dialog = useRef<HTMLElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const [activeCategory, setActiveCategory] = useState<'All' | GalleryCategory>('All')
  const [activeIndex, setActiveIndex] = useState(0)
  const reducedMotion = useReducedMotion()
  const categories: readonly ('All' | GalleryCategory)[] = ['All', ...galleryCategories]
  const filteredImages = activeCategory === 'All'
    ? galleryImages
    : galleryImages.filter((image) => image.category === activeCategory)
  const activeImage = filteredImages[activeIndex] ?? filteredImages[0]

  useEffect(() => {
    if (!isOpen) return

    const initialImage = galleryImages.find((image) => image.id === initialImageId)
    const initialCategory = initialImage?.category ?? 'All'
    const initialImages = initialCategory === 'All'
      ? galleryImages
      : galleryImages.filter((image) => image.category === initialCategory)
    setActiveCategory(initialCategory)
    setActiveIndex(Math.max(0, initialImages.findIndex((image) => image.id === initialImage?.id)))
  }, [isOpen, initialImageId])

  useEffect(() => {
    if (!isOpen) return

    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const previousBodyOverflow = document.body.style.overflow
    const previousRootOverflow = document.documentElement.style.overflow
    document.body.style.overflow = 'hidden'
    document.documentElement.style.overflow = 'hidden'
    closeButton.current?.focus()

    return () => {
      document.body.style.overflow = previousBodyOverflow
      document.documentElement.style.overflow = previousRootOverflow
      if (previousFocus?.isConnected) previousFocus.focus()
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault()
        const direction = event.key === 'ArrowRight' ? 1 : -1
        setActiveIndex((index) => (index + direction + filteredImages.length) % filteredImages.length)
        return
      }
      if (event.key !== 'Tab') return

      const focusable = dialog.current?.querySelectorAll<HTMLElement>('button:not([disabled])')
      if (!focusable?.length) {
        event.preventDefault()
        dialog.current?.focus()
        return
      }

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose, filteredImages.length])

  const selectCategory = (category: 'All' | GalleryCategory) => {
    setActiveCategory(category)
    setActiveIndex(0)
  }

  return (
    createPortal(
      <AnimatePresence>
        {isOpen && activeImage && (
        <motion.div
          className="gallery-modal-backdrop"
          role="presentation"
          onClick={(event) => { if (event.target === event.currentTarget) onClose() }}
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.28 }}
        >
          <motion.section
            ref={dialog}
            className="gallery-modal-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="gallery-modal-title"
            tabIndex={-1}
            initial={reducedMotion ? false : { opacity: 0, scale: 0.96, clipPath: 'inset(3% 4% 3% round 24px)' }}
            animate={{ opacity: 1, scale: 1, clipPath: 'inset(0% 0% 0% round 0px)' }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.985, clipPath: 'inset(2% 3% 2% round 18px)' }}
            transition={{ duration: reducedMotion ? 0 : 0.34, ease: [0.16, 0.76, 0.24, 1] }}
          >
            <h2 className="sr-only" id="gallery-modal-title">Selected work gallery</h2>
            <header className="gallery-modal-topbar">
              <nav className="gallery-filter-list" aria-label="Filter gallery by category">
                {categories.map((category) => (
                <motion.button
                  className={`gallery-filter-button ${activeCategory === category ? 'is-active' : ''}`}
                  key={category}
                  type="button"
                  aria-pressed={activeCategory === category}
                  onClick={() => selectCategory(category)}
                >
                  {activeCategory === category && (
                    <motion.span
                      className="gallery-filter-indicator"
                      layoutId="gallery-filter-pill"
                      transition={reducedMotion ? { duration: 0 } : { type: 'spring', stiffness: 500, damping: 38 }}
                    />
                  )}
                  <span>{category}</span>
                </motion.button>
                ))}
              </nav>
              <div className="gallery-modal-top-actions">
                <span className="gallery-modal-counter" aria-live="polite">
                  {String(activeIndex + 1).padStart(2, '0')} <span>/ {String(filteredImages.length).padStart(2, '0')}</span>
                </span>
                <button className="gallery-modal-close" ref={closeButton} type="button" onClick={onClose} aria-label="Close gallery">
                  <span>Exit</span><small aria-hidden="true">ESC</small><b aria-hidden="true">×</b>
                </button>
              </div>
            </header>

            <div className="gallery-modal-content">
              <ImageLightbox
                images={filteredImages}
                index={activeIndex}
                onChange={setActiveIndex}
              />
              <div className="gallery-modal-thumbnails" role="group" aria-label="Choose an image">
                {filteredImages.map((image, index) => (
                  <button
                    className={`gallery-modal-thumbnail ${activeIndex === index ? 'is-active' : ''}`}
                    key={image.id}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-label={`Show ${image.title}`}
                    aria-current={activeIndex === index ? 'true' : undefined}
                  >
                    <img src={image.src} alt="" loading="lazy" />
                  </button>
                ))}
              </div>
            </div>
          </motion.section>
        </motion.div>
        )}
      </AnimatePresence>,
      document.body,
    )
  )
}

export default function HomePage() {
  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>('.manifesto-grid, .styles-deck, .style-list article, .why-choose-card, .artist-heading, .artist-team, .demo-artist, .reviews-message, .enquiry-heading, .enquiry-form, .faq-list')
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      nodes.forEach((node) => (node as HTMLElement).dataset.visible = 'true')
      return
    }
    document.documentElement.classList.add('reveal-ready')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          (entry.target as HTMLElement).dataset.visible = 'true'
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.08, rootMargin: '0px 0px -44px 0px' })
    nodes.forEach((node) => observer.observe(node))
    return () => {
      observer.disconnect()
      document.documentElement.classList.remove('reveal-ready')
    }
  }, [])

  return (
    <>
      <DynamicAtmosphere />
      <a className="skip-link" href="#main">Skip to content</a>
      <GlassNavbar />
      <main id="main">
        <Hero />
        <Services />
        <Portfolio />
        <WhyChooseStudio />
        <Artist />
        <AboutStudio />
        <CustomerReviews />
        <FAQ />
        <Enquiry />
      </main>
      <footer className="footer-root" id="contact" data-atmosphere="footer">
        <div className="footer-brand-block">
          <a className="footer-brand" href="#top">
            <img className="footer-brand-logo" src={studio.logo} alt="" />
            <span className="footer-brand-copy">{studio.name}<small>Independent tattoo studio</small></span>
          </a>
          <p className="footer-notice">{studio.notice}</p>
        </div>
        <div className="footer-contact">
          <span>Visit</span>
          <p>{studio.city}<br />{studio.address}</p>
          {studioLinks.map && <a href={studioLinks.map} target="_blank" rel="noreferrer noopener">Open in Maps ↗</a>}
        </div>
        <div className="footer-contact">
          <span>Connect</span>
          {studioLinks.instagram && <a href={studioLinks.instagram} target="_blank" rel="noreferrer noopener">Instagram ↗</a>}
          <WhatsAppCTA>WhatsApp</WhatsAppCTA>
        </div>
        <a className="footer-top" href="#top">Back to top ↑</a>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} {studio.name}</span><span>Demo experience</span></div>
      </footer>
      <FloatingSocialButtons />
    </>
  )
}
