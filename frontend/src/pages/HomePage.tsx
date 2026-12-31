import { useEffect, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { buildWhatsAppUrl, portfolio, studio, studioLinks } from '../config/studio'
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
          <a className="hero-secondary" href="#work"><span>Selected work</span><i aria-hidden="true">↓</i></a>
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

function Manifesto() {
  return (
    <section className="manifesto section-shell" id="approach" data-atmosphere="studio">
      <div className="manifesto-kicker"><span>01</span><b>Our approach</b></div>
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

function Portfolio({ onSelect }: { onSelect: (index: number) => void }) {
  return (
    <section className="portfolio section-shell" id="work" data-atmosphere="portfolio">
      <SectionHeading number="02" aside="Selected work / demo references" title={<>Visual<br /><em>evidence.</em></>} />
      <div className="portfolio-grid">
        {portfolio.map((item, index) => (
          <button className={`portfolio-card portfolio-card-${index + 1}`} type="button" key={item.src} onClick={() => onSelect(index)} aria-label={`View ${item.title}, ${item.style}`}>
            <span className="portfolio-image"><img src={item.src} alt={item.alt} loading="lazy" /></span>
            <span className="portfolio-meta"><b>{item.title}</b><small>{item.style}</small><i aria-hidden="true">↗</i></span>
          </button>
        ))}
      </div>
      <p className="portfolio-note">Supplied imagery is used only as a visual reference. Replace with verified artist work before publication.</p>
    </section>
  )
}

function Styles() {
  return (
    <section className="styles-section section-shell" id="styles" data-atmosphere="styles">
      <SectionHeading number="03" aside="Directions / techniques" title={<>Choose the<br /><em>language.</em></>} />
      <div className="styles-deck">
        <p>Style gives us a starting language, not a box to work inside.</p>
        <div>
          <span>Every direction is adapted</span>
          <b>By placement · scale · skin</b>
        </div>
      </div>
      <div className="service-strip" aria-label="Studio services">
        {studio.services.map((service) => (
          <article key={service.number}>
            <span>{service.number}</span>
            <div><h3>{service.title}</h3><p>{service.detail}</p></div>
          </article>
        ))}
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
    <section className="artist-section section-shell" data-atmosphere="artist">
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

function Process() {
  return (
    <section className="process-section section-shell" data-atmosphere="process">
      <SectionHeading number="05" aside="Before / during / after" title={<>The route<br /><em>to the mark.</em></>} />
      <div className="process-intro">
        <p>A clear process keeps the work personal and the next step easy to understand.</p>
        <div><span>Session pace</span><b>Consult · prepare · tattoo · aftercare</b></div>
      </div>
      <div className="process-track">
        {studio.process.map((step) => (
          <article key={step.number}>
            <span>{step.number}</span>
            <h3>{step.title}</h3>
            <p>{step.detail}</p>
          </article>
        ))}
      </div>
      <div className="process-preparation">
        <article>
          <p>Bring to the session</p>
          <ul>
            <li>References and the agreed placement</li>
            <li>Comfortable clothing that exposes the area</li>
            <li>Water and simple refreshments if useful</li>
          </ul>
        </article>
        <article>
          <p>We take care of</p>
          <ul>
            <li>Final stencil and placement check</li>
            <li>A clean, prepared working area</li>
            <li>Aftercare guidance specific to the work</li>
          </ul>
        </article>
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
        <p>06 / Enquiry</p>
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

function Details() {
  return (
    <section className="details-section section-shell" id="details" data-atmosphere="contact">
      <div className="details-copy">
        <p>07 / Location</p>
        <h2>Find<br /><em>the studio.</em></h2>
      </div>
      <div className="details-content">
        <div><span>Address</span><p>{studio.city}<br />{studio.address}</p>{studioLinks.map && <a href={studioLinks.map} target="_blank" rel="noreferrer noopener">Open in Maps ↗</a>}</div>
        <div><span>Connect</span>{studioLinks.instagram && <a href={studioLinks.instagram} target="_blank" rel="noreferrer noopener">Instagram ↗</a>}<WhatsAppCTA>WhatsApp</WhatsAppCTA></div>
      </div>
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

function GalleryDialog({ index, onClose, onChange }: { index: number | null; onClose: () => void; onChange: (index: number) => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const element = dialog.current
    if (!element) return
    if (index !== null && !element.open) element.showModal()
    if (index === null && element.open) element.close()
  }, [index])
  const item = index === null ? null : portfolio[index]
  return (
    <dialog className="gallery-dialog" ref={dialog} aria-label="Portfolio image" onClose={onClose} onClick={(event) => { if (event.target === dialog.current) onClose() }}>
      {item && <div className="dialog-content"><button className="dialog-close" type="button" onClick={onClose} aria-label="Close image">Close ×</button><img src={item.src} alt={item.alt} /><div className="dialog-caption"><span>{item.title} · {item.style}</span><div><button type="button" onClick={() => onChange((index! + portfolio.length - 1) % portfolio.length)} aria-label="Previous image">←</button><button type="button" onClick={() => onChange((index! + 1) % portfolio.length)} aria-label="Next image">→</button></div></div></div>}
    </dialog>
  )
}

export default function HomePage() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>('.manifesto-grid, .portfolio-card, .styles-deck, .service-strip article, .style-list article, .artist-heading, .artist-team, .demo-artist, .process-intro, .process-track article, .process-preparation article, .enquiry-heading, .enquiry-form, .details-copy, .details-content, .faq-list')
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
        <Manifesto />
        <Portfolio onSelect={setSelectedImage} />
        <Styles />
        <Artist />
        <Process />
        <Enquiry />
        <Details />
      </main>
      <footer className="footer-root" data-atmosphere="footer">
        <a className="footer-brand" href="#top">
          <img className="footer-brand-logo" src={studio.logo} alt="" />
          <span className="footer-brand-copy">{studio.name}<small>Independent tattoo studio</small></span>
        </a>
        <p>{studio.notice}</p>
        <a className="footer-top" href="#top">Back to top ↑</a>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} {studio.name}</span><span>Demo experience</span></div>
      </footer>
      <FloatingSocialButtons />
      <GalleryDialog index={selectedImage} onClose={() => setSelectedImage(null)} onChange={setSelectedImage} />
    </>
  )
}
