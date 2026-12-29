import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { studio, studioLinks } from '../config/studio'

const links = [
  ['Work', '#work'],
  ['Approach', '#approach'],
  ['Styles', '#styles'],
  ['Enquire', '#enquire'],
] as const

export function ScrollProgressIndicator() {
  useEffect(() => {
    let frame = 0
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight
        document.documentElement.style.setProperty('--reading-progress', `${max > 0 ? Math.min(1, window.scrollY / max) : 0}`)
      })
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])
  return <div className="reading-progress" aria-hidden="true" />
}

export function DynamicAtmosphere() {
  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>('[data-atmosphere]')
    if (!('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (visible) document.documentElement.dataset.atmosphere = (visible.target as HTMLElement).dataset.atmosphere
    }, { threshold: [0.08, 0.2, 0.45, 0.7], rootMargin: '-12% 0px -18% 0px' })
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])
  return <div className="atmosphere" aria-hidden="true" />
}

export function WhatsAppCTA({ className = '', children = 'Enquire on WhatsApp' }: { className?: string; children?: ReactNode }) {
  if (!studioLinks.whatsapp) return null
  return <a className={className} href={studioLinks.whatsapp} target="_blank" rel="noreferrer noopener">{children}<span aria-hidden="true">↗</span></a>
}

export function ButterflyLayer() {
  return (
    <div className="butterfly-layer" aria-hidden="true">
      <svg className="butterfly butterfly-one" viewBox="0 0 80 68">
        <g className="butterfly-wing butterfly-wing-left">
          <path d="M38 34C31 7 10 2 8 14c-3 15 12 28 30 26Z" />
          <path d="M37 38C20 34 7 43 10 54c3 10 20 8 30-10Z" />
        </g>
        <g className="butterfly-wing butterfly-wing-right">
          <path d="M42 34C49 7 70 2 72 14c3 15-12 28-30 26Z" />
          <path d="M43 38C60 34 73 43 70 54c-3 10-20 8-30-10Z" />
        </g>
        <path className="butterfly-body" d="M40 23c-4 0-4 23 0 28 4-5 4-28 0-28Z" />
      </svg>
      <svg className="butterfly butterfly-two" viewBox="0 0 80 68">
        <g className="butterfly-wing butterfly-wing-left">
          <path d="M38 34C31 7 10 2 8 14c-3 15 12 28 30 26Z" />
          <path d="M37 38C20 34 7 43 10 54c3 10 20 8 30-10Z" />
        </g>
        <g className="butterfly-wing butterfly-wing-right">
          <path d="M42 34C49 7 70 2 72 14c3 15-12 28-30 26Z" />
          <path d="M43 38C60 34 73 43 70 54c-3 10-20 8-30-10Z" />
        </g>
        <path className="butterfly-body" d="M40 23c-4 0-4 23 0 28 4-5 4-28 0-28Z" />
      </svg>
    </div>
  )
}

export function FloatingSocialButtons() {
  return (
    <div className="floating-social" aria-label="Social contact options">
      {studioLinks.whatsapp && (
        <a className="social-button social-whatsapp" href={studioLinks.whatsapp} target="_blank" rel="noreferrer noopener" aria-label="Enquire on WhatsApp">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path fill="currentColor" d="M20.52 3.48A11.86 11.86 0 0 0 12.07 0C5.49 0 .15 5.34.15 11.92c0 2.1.55 4.15 1.59 5.96L.06 24l6.27-1.64a11.9 11.9 0 0 0 5.74 1.46h.01c6.58 0 11.92-5.34 11.92-11.92 0-3.18-1.24-6.17-3.48-8.42Zm-8.44 18.34h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.72.98 1-3.63-.24-.37a9.87 9.87 0 0 1-1.52-5.29c0-5.48 4.46-9.94 9.95-9.94 2.66 0 5.15 1.04 7.03 2.92a9.87 9.87 0 0 1 2.91 7.03c0 5.49-4.46 9.95-9.94 9.95Zm5.45-7.45c-.3-.15-1.77-.87-2.05-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z" />
          </svg>
        </a>
      )}
      {studioLinks.instagram && (
        <a className="social-button social-instagram" href={studioLinks.instagram} target="_blank" rel="noreferrer noopener" aria-label="Visit Instagram">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
            <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
            <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
          </svg>
        </a>
      )}
    </div>
  )
}

export function GlassNavbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  useEffect(() => {
    let frame = 0
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => setScrolled(window.scrollY > 24))
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update, { passive: true })
    const close = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', close)
    const sections = links.map(([, href]) => document.querySelector<HTMLElement>(href)).filter((item): item is HTMLElement => Boolean(item))
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (visible) setActive(`#${visible.target.id}`)
    }, { rootMargin: '-28% 0px -58% 0px', threshold: [0, 0.2, 0.5] })
    sections.forEach((section) => observer.observe(section))
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      window.removeEventListener('keydown', close)
      observer.disconnect()
    }
  }, [])

  return <header className={`header ${scrolled ? 'header-scrolled' : ''}`}>
    <a className="wordmark" href="#top" aria-label={`${studio.name}, home`} onClick={() => setOpen(false)}>
      <span className="wordmark-mark" aria-hidden="true">A<span>—</span>K</span>
      <span>{studio.name}<small>INDEPENDENT TATTOO STUDIO</small></span>
    </a>
    <button className="menu-toggle" aria-expanded={open} aria-controls="site-navigation" onClick={() => setOpen(!open)}>
      <span>{open ? 'Close' : 'Menu'}</span><span className="menu-lines" aria-hidden="true">{open ? '×' : '☰'}</span>
    </button>
    <nav id="site-navigation" className={`navigation ${open ? 'navigation-open' : ''}`} aria-label="Main navigation">
      {links.map(([label, href]) => <a className={active === href ? 'nav-active' : ''} key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
      <WhatsAppCTA className="nav-cta">Enquire on WhatsApp</WhatsAppCTA>
      {!studioLinks.whatsapp && <a className="nav-cta" href="#enquire" onClick={() => setOpen(false)}>Start a project <span aria-hidden="true">↗</span></a>}
    </nav>
    <ScrollProgressIndicator />
  </header>
}
