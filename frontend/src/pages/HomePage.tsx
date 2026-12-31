import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import type { FormEvent, PointerEvent as ReactPointerEvent, ReactNode } from 'react'
import { buildWhatsAppUrl, galleryCategories, galleryImages, portfolio, studio, studioLinks } from '../config/studio'
import type { GalleryCategory, GalleryImage } from '../config/studio'
import { DynamicAtmosphere, FloatingSocialButtons, GlassNavbar, WhatsAppCTA } from '../components/StudioChrome'

function SectionHeading({ number, title, aside, id }: { number: string; title: ReactNode; aside?: string; id?: string }) {
  return (
    <header className="section-heading">
      <p className="section-index"><span>{number}</span> {aside}</p>
      <h2 id={id}>{title}</h2>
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
      <img className="studio-logo-image landing-logo" src={studio.logo} alt="" />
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
        <img className="studio-logo-image hero-seal-logo" src={studio.logo} alt="" />
      </div>
      <div className="hero-side-mark" aria-hidden="true">EST. DEMO / 093</div>
    </section>
  )
}

const featuredTattooImages = galleryImages.filter((image) => image.category === 'Tattoo Art')

type GalleryPauseReason = 'focus' | 'pointer' | 'scroll'

function GalleryMarqueeCard({
  image,
  onSelect,
  duplicate = false,
}: {
  image: GalleryImage
  onSelect: (imageId: string) => void
  duplicate?: boolean
}) {
  const artwork = (
    <>
      <img src={image.src} alt={duplicate ? '' : image.alt} loading="lazy" decoding="async" draggable={false} />
      <span className="gallery-marquee-card-shade" aria-hidden="true" />
      <span className="gallery-marquee-card-copy">
        <small>{image.category}</small>
        <strong>{image.title}</strong>
      </span>
    </>
  )

  if (duplicate) {
    return <div className="gallery-marquee-card" onClick={() => onSelect(image.id)}>{artwork}</div>
  }

  return (
    <button
      className="gallery-marquee-card"
      type="button"
      onClick={() => onSelect(image.id)}
      aria-label={`View ${image.title}: ${image.alt}`}
    >
      {artwork}
    </button>
  )
}

function GalleryMarquee({ images, onSelect }: { images: readonly GalleryImage[]; onSelect: (imageId: string) => void }) {
  const viewport = useRef<HTMLDivElement>(null)
  const firstGroup = useRef<HTMLDivElement>(null)
  const pointerStart = useRef<{ id: number; type: string; x: number; moved: boolean } | null>(null)
  const ignoreClick = useRef(false)
  const clickResetTimer = useRef<number | null>(null)
  const scrollResumeTimer = useRef<number | null>(null)
  const pauseReasons = useRef({ focus: false, pointer: false, scroll: false })
  const [cloneCount, setCloneCount] = useState(1)
  const [isPaused, setIsPaused] = useState(false)
  const [hasActivePointer, setHasActivePointer] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const reducedMotion = useReducedMotion()

  const updatePause = useCallback((reason: GalleryPauseReason, paused: boolean) => {
    pauseReasons.current[reason] = paused
    setIsPaused(Object.values(pauseReasons.current).some(Boolean))
  }, [])

  const pauseForScroll = useCallback(() => {
    if (scrollResumeTimer.current !== null) window.clearTimeout(scrollResumeTimer.current)
    updatePause('scroll', true)
    scrollResumeTimer.current = window.setTimeout(() => {
      scrollResumeTimer.current = null
      updatePause('scroll', false)
    }, 700)
  }, [updatePause])

  const normalizeScrollPosition = useCallback(() => {
    const track = viewport.current
    const group = firstGroup.current
    if (!track || !group) return

    const groupWidth = group.offsetWidth
    if (groupWidth <= 0) return

    const start = groupWidth * cloneCount
    if (track.scrollLeft < start || track.scrollLeft >= start + groupWidth) {
      const offset = ((track.scrollLeft - start) % groupWidth + groupWidth) % groupWidth
      track.scrollLeft = start + offset
    }
  }, [cloneCount])

  useLayoutEffect(() => {
    const track = viewport.current
    const group = firstGroup.current
    if (!track || !group) return

    const updateCloneCount = () => {
      const groupWidth = group.offsetWidth
      if (groupWidth <= 0) return

      const nextCount = Math.max(1, Math.ceil(track.clientWidth / groupWidth) + 1)
      setCloneCount((current) => current === nextCount ? current : nextCount)
    }
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(updateCloneCount)

    updateCloneCount()
    observer?.observe(track)
    observer?.observe(group)
    return () => observer?.disconnect()
  }, [])

  useLayoutEffect(() => {
    const track = viewport.current
    const group = firstGroup.current
    if (!track || !group) return
    track.scrollLeft = group.offsetWidth * cloneCount
  }, [cloneCount])

  useEffect(() => {
    if (!hasActivePointer) return

    const finishPointer = (event: PointerEvent) => {
      const start = pointerStart.current
      if (!start || start.id !== event.pointerId) return

      if (start.moved || event.type === 'pointercancel') {
        ignoreClick.current = true
        clickResetTimer.current = window.setTimeout(() => {
          ignoreClick.current = false
          clickResetTimer.current = null
        }, 0)
        pauseForScroll()
      }

      pointerStart.current = null
      setHasActivePointer(false)
      setIsDragging(false)
      updatePause('pointer', false)
    }

    const movePointer = (event: PointerEvent) => {
      const start = pointerStart.current
      const track = viewport.current
      if (!start || start.id !== event.pointerId || !track) return

      const distance = event.clientX - start.x
      if (Math.abs(distance) > 5) start.moved = true
      if (!start.moved || start.type !== 'mouse') return

      event.preventDefault()
      setIsDragging(true)
      track.scrollLeft -= distance
      normalizeScrollPosition()
      start.x = event.clientX
    }

    window.addEventListener('pointermove', movePointer)
    window.addEventListener('pointerup', finishPointer)
    window.addEventListener('pointercancel', finishPointer)
    return () => {
      window.removeEventListener('pointermove', movePointer)
      window.removeEventListener('pointerup', finishPointer)
      window.removeEventListener('pointercancel', finishPointer)
    }
  }, [hasActivePointer, normalizeScrollPosition, pauseForScroll, updatePause])

  useEffect(() => () => {
    if (clickResetTimer.current !== null) window.clearTimeout(clickResetTimer.current)
    if (scrollResumeTimer.current !== null) window.clearTimeout(scrollResumeTimer.current)
  }, [])

  useEffect(() => {
    if (reducedMotion || isPaused) return

    const track = viewport.current
    if (!track || !firstGroup.current) return

    let frame = 0
    let lastTime = 0
    let isVisible = false

    const stop = () => {
      if (frame) cancelAnimationFrame(frame)
      frame = 0
      lastTime = 0
    }
    const tick = (time: number) => {
      if (!isVisible || document.hidden) {
        stop()
        return
      }
      if (!lastTime) lastTime = time
      const elapsed = Math.min(time - lastTime, 48)
      lastTime = time
      track.scrollLeft += elapsed * 0.04
      normalizeScrollPosition()
      frame = requestAnimationFrame(tick)
    }
    const start = () => {
      if (!frame && isVisible && !document.hidden) frame = requestAnimationFrame(tick)
    }
    const observer = typeof IntersectionObserver === 'undefined'
      ? null
      : new IntersectionObserver(([entry]) => {
        isVisible = entry?.isIntersecting ?? false
        if (isVisible) start()
        else stop()
      }, { threshold: 0.01 })
    const updateVisibility = () => {
      if (document.hidden) stop()
      else start()
    }

    if (observer) observer.observe(track)
    else {
      isVisible = true
      start()
    }
    document.addEventListener('visibilitychange', updateVisibility)
    return () => {
      stop()
      observer?.disconnect()
      document.removeEventListener('visibilitychange', updateVisibility)
    }
  }, [isPaused, normalizeScrollPosition, reducedMotion])

  const moveByCard = (direction: -1 | 1) => {
    const track = viewport.current
    const card = track?.querySelector<HTMLElement>('.gallery-marquee-card')
    if (!track || !card) return
    track.scrollBy({
      left: direction * (card.getBoundingClientRect().width + 20),
      behavior: reducedMotion ? 'auto' : 'smooth',
    })
  }

  const renderGroup = (duplicate: boolean, key: string) => (
    <div
      className={`gallery-marquee-group${duplicate ? ' gallery-marquee-group-duplicate' : ''}`}
      key={key}
      ref={duplicate ? undefined : firstGroup}
      aria-hidden={duplicate || undefined}
    >
      {images.map((image) => <GalleryMarqueeCard duplicate={duplicate} image={image} key={image.id} onSelect={onSelect} />)}
    </div>
  )

  return (
    <div className="gallery-marquee-shell">
      <div
        className={`gallery-marquee-viewport${isDragging ? ' gallery-marquee-viewport-dragging' : ''}`}
        ref={viewport}
        role="region"
        aria-label="Featured tattoo gallery"
        tabIndex={0}
        onScroll={normalizeScrollPosition}
        onWheel={(event) => {
          if (event.deltaX !== 0 || event.shiftKey) pauseForScroll()
        }}
        onFocus={(event) => updatePause('focus', event.target instanceof HTMLElement && event.target.matches(':focus-visible'))}
        onBlur={(event) => {
          if (!(event.relatedTarget instanceof Node) || !event.currentTarget.contains(event.relatedTarget)) updatePause('focus', false)
        }}
        onKeyDown={(event) => {
          if (event.target !== event.currentTarget) return
          if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault()
            moveByCard(event.key === 'ArrowLeft' ? -1 : 1)
          }
        }}
        onPointerDown={(event: ReactPointerEvent<HTMLDivElement>) => {
          if (event.pointerType === 'mouse' && event.button !== 0) return
          pointerStart.current = {
            id: event.pointerId,
            type: event.pointerType,
            x: event.clientX,
            moved: false,
          }
          setHasActivePointer(true)
          updatePause('pointer', true)
        }}
        onClickCapture={(event) => {
          if (!ignoreClick.current) return
          ignoreClick.current = false
          if (clickResetTimer.current !== null) window.clearTimeout(clickResetTimer.current)
          clickResetTimer.current = null
          event.preventDefault()
          event.stopPropagation()
        }}
      >
        <div className="gallery-marquee-track">
          {Array.from({ length: cloneCount }, (_, index) => renderGroup(true, `leading-${index}`))}
          {renderGroup(false, 'primary')}
          {Array.from({ length: cloneCount }, (_, index) => renderGroup(true, `trailing-${index}`))}
        </div>
      </div>
    </div>
  )
}

function Portfolio() {
  const [galleryOpen, setGalleryOpen] = useState(false)
  const [initialImageId, setInitialImageId] = useState<string | null>(null)
  const closeGallery = useCallback(() => setGalleryOpen(false), [])
  const openGallery = useCallback((imageId?: string) => {
    setInitialImageId(imageId ?? null)
    setGalleryOpen(true)
  }, [])

  return (
    <section className="portfolio section-shell" id="gallery" data-atmosphere="portfolio">
      <SectionHeading number="01" aside="Selected tattoo art / studio references" title={<>The<br /><em>gallery.</em></>} />
      <GalleryMarquee images={featuredTattooImages} onSelect={openGallery} />
      <div className="gallery-explore-wrap">
        <button className="gallery-explore-more" type="button" onClick={() => openGallery()}>
          Explore more <span aria-hidden="true">↗</span>
        </button>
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
    title: 'Made to stay with you.',
    copy: 'Custom artwork shaped around your idea, story, placement and scale.',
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
    title: 'A detail, deliberately placed.',
    copy: 'A considered placement, jewellery options and clear guidance for your choice.',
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
    copy: 'Talk through suitability, aftercare and possible session expectations in a consultation.',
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
      <SectionHeading number="02" aside="Three ways to make a mark" title={<>Three ways<br /><em>to make a mark.</em></>} />
      <p className="service-section-intro">From a mark made to last, to a detail chosen for today, to a fresh start — explore what feels right for you.</p>
      <div className="service-showcase">
        {serviceShowcaseItems.map((service) => (
          <article className="service-row" key={service.number} aria-labelledby={`service-title-${service.number}`}>
            <div className="service-row-copy-panel">
              <header className="service-row-intro">
                <p className="service-row-eyebrow"><span>{service.number}</span><i aria-hidden="true"> / </i>{service.eyebrow}</p>
                <h3 id={`service-title-${service.number}`}>{service.title}</h3>
              </header>
              <p className="service-row-copy">{service.copy}</p>
              <div className="service-row-details">
                <p className="service-row-details-label">THE APPROACH</p>
                <ul>
                  {service.highlights.map((highlight) => (
                    <li key={highlight}><span aria-hidden="true">—</span>{highlight}</li>
                  ))}
                </ul>
                <a className="service-row-link" href={service.actionHref}>
                  {service.actionLabel}<span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
            <figure className="service-row-visual">
              <a className="service-row-image" href="#gallery" aria-label={`Explore gallery: ${service.imageLabel}`}>
                <img src={service.image} alt={service.alt} loading="lazy" decoding="async" />
                <span className="service-row-image-index" aria-hidden="true">{service.number}<i> / 03</i></span>
              </a>
              <figcaption><span>{service.imageLabel}</span><span>{service.detail}</span></figcaption>
            </figure>
          </article>
        ))}
      </div>
    </section>
  )
}

function Artist() {
  const artist = studio.artistProfile

  return (
    <section className="artist-section section-shell" id="artist" data-atmosphere="artist" aria-labelledby="artist-section-title">
      <figure className="artist-visual">
        <div className="artist-visual-frame">
          <img src={artist.visual.src} alt={artist.visual.alt} loading="lazy" decoding="async" />
          <span className="artist-visual-index" aria-hidden="true">04 / 01</span>
          <span className="artist-visual-note">Selected work · Demo reference</span>
        </div>
        <figcaption>{artist.visual.caption}</figcaption>
      </figure>

      <div className="artist-profile">
        <p className="artist-index">04 / The hand behind the work</p>
        <h2 id="artist-section-title">Meet the<br /><em>artist.</em></h2>
        <div className="artist-identity">
          <div>
            <h3>{artist.name}</h3>
            <p>{artist.role}</p>
          </div>
          <span className="artist-demo-tag">Demo profile</span>
        </div>
        <p className="artist-introduction">{artist.introduction}</p>

        <section className="artist-specialties" aria-labelledby="artist-specialties-title">
          <h3 className="artist-detail-label" id="artist-specialties-title">Signature skills</h3>
          <ul>
            {artist.specialties.map((specialty) => (
              <li key={specialty.name}>
                <span>{specialty.name}</span>
                <p>{specialty.detail}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="artist-credentials" aria-labelledby="artist-credentials-title">
          <div className="artist-credentials-heading">
            <h3 className="artist-detail-label" id="artist-credentials-title">Certifications & training</h3>
            <span>Details to verify</span>
          </div>
          {artist.credentials.map((credential) => (
            <article className="artist-credential" key={credential.title}>
              <span className="artist-credential-mark" aria-hidden="true">C</span>
              <div>
                <h4>{credential.title}</h4>
                <p>{credential.issuer} <i aria-hidden="true">·</i> {credential.year}</p>
              </div>
            </article>
          ))}
          <p className="artist-credential-note">Demo fields — replace with verified credential details before publication.</p>
        </section>

        <div className="artist-actions">
          <a className="artist-primary-link" href="#enquire">Discuss a piece <span aria-hidden="true">↗</span></a>
          <a className="artist-secondary-link" href="#gallery">View selected work</a>
        </div>
      </div>
    </section>
  )
}

function AboutStudio() {
  return (
    <section className="why-choose-section section-shell" id="about" data-atmosphere="studio" aria-labelledby="studio-approach-title">
      <SectionHeading number="03" aside="The studio / our approach" id="studio-approach-title" title={<>Good work<br /><em>starts here.</em></>} />
      <p className="why-choose-intro">Every mark starts as a conversation. We take time to understand the idea, placement and reason behind it, then shape an original composition made to live naturally on the body.</p>
      <div className="why-choose-layout">
        <figure className="why-environment">
          <div className="why-environment-frame">
            <img
              src={studio.environmentImage.src}
              alt={studio.environmentImage.alt}
              width={studio.environmentImage.width}
              height={studio.environmentImage.height}
              loading="lazy"
              decoding="async"
            />
            <span className="why-environment-index" aria-hidden="true">STUDIO / 01</span>
          </div>
          <figcaption><span>Studio setting</span><span>Supplied interior · Visual reference</span></figcaption>
        </figure>
        <div className="why-choose-list">
          {studio.whyChooseUs.map((reason) => (
            <article className="why-choose-row" key={reason.number}>
              <span className="why-choose-number">{reason.number}</span>
              <div>
                <h3>{reason.title}</h3>
                <p>{reason.detail}</p>
              </div>
            </article>
          ))}
          <a className="line-link" href="#enquire">Discuss your idea <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </section>
  )
}

function ReviewCard({ review, index, featured = false }: { review: (typeof studio.reviews)[number]; index: number; featured?: boolean }) {
  return (
    <article className={`review-card${featured ? ' review-card-featured' : ''}`}>
      <div className="review-card-meta">
        <span>DEMO REVIEW / 0{index + 1}</span>
        <span>{review.service}</span>
      </div>
      <div className="review-rating" aria-label={`Sample rating: ${review.rating} out of 5`}>
        <span className="review-stars" aria-hidden="true">
          {Array.from({ length: 5 }, (_, starIndex) => <i className={starIndex < review.rating ? 'is-filled' : ''} key={starIndex}>★</i>)}
        </span>
        <span className="review-rating-value">{review.rating} / 5 <i>sample</i></span>
      </div>
      <blockquote><p>“{review.quote}”</p></blockquote>
      <footer className="review-card-author">
        <span className="review-initials" aria-hidden="true">{review.initials}</span>
        <div><cite>{review.name}</cite><small>Fictional demo reviewer</small></div>
        <span className="review-demo-mark">DEMO</span>
      </footer>
    </article>
  )
}

function CustomerReviews() {
  const [featuredReview, ...supportingReviews] = studio.reviews

  return (
    <section className="reviews-section section-shell" id="reviews" data-atmosphere="reviews" aria-labelledby="reviews-title">
      <SectionHeading number="06" aside="Demo reviews / sample content" id="reviews-title" title={<>In their<br /><em>words.</em></>} />
      <p className="reviews-demo-note">Fictional names, comments and ratings for layout demonstration — replace with approved, verified client feedback before publication.</p>
      <div className="reviews-layout">
        {featuredReview && <ReviewCard review={featuredReview} index={0} featured />}
        <div className="reviews-supporting">
          {supportingReviews.map((review, index) => <ReviewCard index={index + 1} key={review.name} review={review} />)}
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
    const nodes = document.querySelectorAll<HTMLElement>('.why-environment, .styles-deck, .style-list article, .why-choose-row, .artist-visual, .artist-profile, .reviews-layout, .enquiry-heading, .enquiry-form, .faq-list')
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
        <Artist />
        <AboutStudio />
        <CustomerReviews />
        <FAQ />
        <Enquiry />
      </main>
      <footer className="footer-root" id="contact" data-atmosphere="footer">
        <div className="footer-brand-block">
          <a className="footer-brand" href="#top">
            <img className="studio-logo-image footer-brand-logo" src={studio.logo} alt="" />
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
