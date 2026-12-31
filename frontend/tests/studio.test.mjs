import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const content = await readFile(new URL('../src/config/studio.ts', import.meta.url), 'utf8')
const homePage = await readFile(new URL('../src/pages/HomePage.tsx', import.meta.url), 'utf8')
const styles = await readFile(new URL('../src/index.css', import.meta.url), 'utf8')
const chrome = await readFile(new URL('../src/components/StudioChrome.tsx', import.meta.url), 'utf8')

test('studio demo uses editable identity placeholders and a local tattoo portfolio', () => {
  assert.match(content, /\[Studio Name\]/)
  assert.match(content, /\[Artist Name\]/)
  assert.match(content, /Chikhli, Buldhana/)
  assert.match(content, /Maharashtra - 443201/)
  assert.match(content, /918262939584/)
  assert.match(content, /https:\/\/www\.instagram\.com\/mayuresh_mahimane\/\?hl=en/)
  assert.match(content, /https:\/\/maps\.app\.goo\.gl\/XtuZ2r85gNpJuq6A8/)
  assert.match(content, /\/images\/images\.jpeg/)
  assert.match(content, /\/images\/images%20\(1\)\.jpeg/)
  assert.doesNotMatch(content, /blush|bridal makeup|beauty parlour/i)
})

test('gallery data uses the three supported categories and existing public images', async () => {
  assert.match(content, /export const galleryCategories = \['Tattoo Art', 'Tattoo Removal', 'Piercing'\] as const/)
  assert.match(content, /export type GalleryImage = \{[\s\S]*?id: string[\s\S]*?src: string[\s\S]*?alt: string[\s\S]*?title: string[\s\S]*?description: string[\s\S]*?category: GalleryCategory/)
  assert.match(content, /export const galleryImages = \[[\s\S]*?satisfies readonly GalleryImage\[\]/)
  assert.match(content, /featuredGalleryImages = galleryCategories[\s\S]*?\.filter\(/)

  for (const path of [
    'images/images.jpeg',
    'images/images (1).jpeg',
    'images/images (2).jpeg',
    'images/images (3).jpeg',
    'images/What-Is-Laser-Tattoo-Removal.webp',
    'images/laser-tattoo-removal.webp',
    'images/piercing1.webp',
    'images/piercing2.webp',
  ]) {
    await readFile(new URL(`../public/${path}`, import.meta.url))
  }
})

test('home sections follow the requested order and navigation targets', () => {
  assert.match(homePage, /<div className="gallery-bubble-stage">[\s\S]*?gallery-view-all-button/)
  assert.match(homePage, /offset: \['start start', 'end end'\]/)
  assert.match(homePage, /layoutId="gallery-filter-pill"/)
  assert.match(homePage, /event\.key === 'ArrowLeft'[\s\S]*?event\.key === 'ArrowRight'/)
  assert.match(homePage, /onTouchStart[\s\S]*?onTouchEnd/)
  assert.match(homePage, /aria-modal="true"/)

  const sectionMarkers = [
    '<Hero />',
    '<Services />',
    '<Portfolio />',
    '<WhyChooseStudio />',
    '<Artist />',
    '<AboutStudio />',
    '<CustomerReviews />',
    '<FAQ />',
    '<Enquiry />',
    '<footer className="footer-root" id="contact"',
  ]
  const positions = sectionMarkers.map((marker) => homePage.indexOf(marker))
  assert.ok(positions.every((position) => position >= 0))
  assert.deepEqual(positions, [...positions].sort((first, second) => first - second))

  const linksBlock = chrome.match(/const links = \[([\s\S]*?)\] as const/)?.[1]
  assert.ok(linksBlock)
  const links = [...linksBlock.matchAll(/\['([^']+)', '([^']+)'\]/g)].map(([, label, href]) => [label, href])
  assert.deepEqual(links, [
    ['Gallery', '#gallery'],
    ['Services', '#services'],
    ['Artist', '#artist'],
    ['About', '#about'],
    ['Contact', '#contact'],
  ])
})

test('services showcase uses local images in a normal responsive vertical layout', async () => {
  assert.match(homePage, /eyebrow: 'TATTOO ART'/)
  assert.match(homePage, /eyebrow: 'PIERCING'/)
  assert.match(homePage, /eyebrow: 'LASER REMOVAL'/)
  assert.match(homePage, /image: '\/images\/images\.jpeg'/)
  assert.match(homePage, /image: '\/images\/piercing1\.webp'/)
  assert.match(homePage, /image: '\/images\/What-Is-Laser-Tattoo-Removal\.webp'/)
  const services = homePage.slice(homePage.indexOf('function Services()'), homePage.indexOf('function Artist()'))
  assert.match(services, /className="service-showcase"/)
  assert.match(services, /className="service-row"/)
  assert.match(services, /className="service-row-image"/)
  assert.match(services, /className="service-row-copy"/)
  assert.match(services, /service\.highlights\.map/)
  assert.match(services, /className="service-row-link"/)
  assert.doesNotMatch(services, /gsap|ScrollTrigger|pin:\s*true|st-ride|st-mon|st-waves|clipPath/)
  assert.match(styles, /\.service-row \{[\s\S]*?grid-template-areas: "intro image details" "copy image details"/)
  assert.match(styles, /@media \(max-width: 1023px\) \{[\s\S]*?grid-template-areas: "intro" "image" "copy" "details"/)
  assert.match(styles, /@media \(max-width: 1023px\)[\s\S]*?\.service-row-copy \{[^}]*font-size: 1rem[^}]*line-height: 1\.7/)
  assert.match(styles, /@media \(max-width: 1023px\)[\s\S]*?\.service-row-link \{[^}]*min-height: 48px/)
  assert.doesNotMatch(styles, /\.st-(?:stage|ride|mon|card|side|beam|kick|frame|cap|glow|floor|h|cta|pips|pip)\b|service-pin-wrap|service-strip/)
  assert.match(homePage, /layoutId="gallery-filter-pill"/)

  for (const path of [
    'images/images.jpeg',
    'images/piercing1.webp',
    'images/What-Is-Laser-Tattoo-Removal.webp',
  ]) {
    await readFile(new URL(`../public/${path}`, import.meta.url))
  }
})
