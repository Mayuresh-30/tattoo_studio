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

test('studio logo uses transparent artwork with a responsive, theme-matched glass background', async () => {
  assert.match(content, /logo:\s*'\/logo\/images\.png'/)
  await readFile(new URL('../public/logo/images.png', import.meta.url))
  assert.match(chrome, /className="studio-logo-image wordmark-logo"/)
  assert.match(homePage, /className="studio-logo-image landing-logo"/)
  assert.match(homePage, /className="studio-logo-image hero-seal-logo"/)
  assert.match(homePage, /className="studio-logo-image footer-brand-logo"/)
  assert.match(styles, /\.studio-logo-image\s*\{[^}]*backdrop-filter:\s*blur\([^)]*\)[^}]*object-fit:\s*contain/)
  assert.match(styles, /--logo-glass-background:\s*rgba\(/)
  assert.match(styles, /html\[data-atmosphere="studio"\],[\s\S]*?--logo-glass-background:\s*rgba\(/)
  assert.match(styles, /\.wordmark-logo\s*\{[^}]*width:\s*56px/)
  assert.match(styles, /\.hero-seal-logo\s*\{[^}]*width:\s*64px/)
  assert.match(styles, /\.wordmark-copy,\s*\.footer-brand-copy\s*\{[^}]*backdrop-filter:\s*blur\(18px\)[^}]*color:\s*var\(--brand-glass-ink\)/)
  assert.match(styles, /--brand-glass-background:\s*rgba\(237,231,223,\.07\)/)
  assert.match(styles, /--brand-glass-ink:\s*var\(--ink\)/)
  assert.match(styles, /html\[data-atmosphere="studio"\],[\s\S]*?--brand-glass-background:\s*rgba\(23,23,25,\.07\)[\s\S]*?--brand-glass-ink:\s*#171719/)
  assert.match(styles, /\.wordmark small,\s*\.footer-brand-copy small\s*\{[^}]*color:\s*var\(--brand-glass-copy\)/)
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
  assert.match(homePage, /const featuredTattooImages = galleryImages\.filter\(\(image\) => image\.category === 'Tattoo Art'\)/)
  assert.match(homePage, /className=\{`gallery-marquee-viewport/)
  assert.match(homePage, /Explore more <span aria-hidden="true">↗<\/span>/)
  assert.match(homePage, /aria-label=\{`View \$\{image\.title\}: \$\{image\.alt\}`\}/)
  assert.match(homePage, /if \(reducedMotion \|\| isPaused\) return/)
  assert.match(homePage, /track\.scrollLeft \+= elapsed \* 0\.04/)
  assert.match(homePage, /Math\.ceil\(track\.clientWidth \/ groupWidth\) \+ 1/)
  assert.match(homePage, /const start = groupWidth \* cloneCount/)
  assert.match(homePage, /onScroll=\{normalizeScrollPosition\}/)
  assert.match(homePage, /track\.scrollLeft -= distance/)
  assert.match(homePage, /Array\.from\(\{ length: cloneCount \}/)
  assert.match(homePage, /if \(duplicate\) \{\s*return <div className="gallery-marquee-card" onClick=/)
  assert.doesNotMatch(homePage, /gallery-marquee-arrow|updatePause\('hover'/)
  assert.match(homePage, /onWheel=\{\(event\) => \{\s*if \(event\.deltaX !== 0 \|\| event\.shiftKey\) pauseForScroll\(\)/)
  assert.match(homePage, /const pauseForScroll = useCallback\(\(\) => \{[\s\S]*?updatePause\('scroll', true\)[\s\S]*?\}, 700\)/)
  assert.match(homePage, /onFocus=\{\(event\) => updatePause\('focus', event\.target instanceof HTMLElement && event\.target\.matches\(':focus-visible'\)\)\}/)
  assert.doesNotMatch(homePage, /gallery-bubble-stage|gallery-orbit-ring|gallery-scroll-track|useScroll/)
  assert.match(styles, /\.gallery-marquee-viewport\s*\{[^}]*overflow-x:\s*auto[^}]*scrollbar-width:\s*none/)
  assert.match(styles, /\.gallery-marquee-viewport\s*\{[^}]*scroll-behavior:\s*auto/)
  assert.match(styles, /\.gallery-marquee-card:hover > img\s*\{\s*transform:\s*scale\(1\.06\)/)
  assert.match(homePage, /layoutId="gallery-filter-pill"/)
  assert.match(homePage, /event\.key === 'ArrowLeft'[\s\S]*?event\.key === 'ArrowRight'/)
  assert.match(homePage, /onTouchStart[\s\S]*?onTouchEnd/)
  assert.match(homePage, /aria-modal="true"/)

  const sectionMarkers = [
    '<Hero />',
    '<Services />',
    '<Portfolio />',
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

test('services showcase uses local imagery in an editorial desktop spread and mobile stack', async () => {
  assert.match(homePage, /eyebrow: 'TATTOO ART'/)
  assert.match(homePage, /eyebrow: 'PIERCING'/)
  assert.match(homePage, /eyebrow: 'LASER REMOVAL'/)
  assert.match(homePage, /image: '\/images\/images\.jpeg'/)
  assert.match(homePage, /image: '\/images\/piercing1\.webp'/)
  assert.match(homePage, /image: '\/images\/What-Is-Laser-Tattoo-Removal\.webp'/)
  const services = homePage.slice(homePage.indexOf('function Services()'), homePage.indexOf('function Artist()'))
  assert.match(services, /className="service-showcase"/)
  assert.match(services, /className="service-row"/)
  assert.match(services, /className="service-row-copy-panel"/)
  assert.match(services, /className="service-row-visual"/)
  assert.match(services, /className="service-row-image"/)
  assert.match(services, /className="service-row-copy"/)
  assert.match(services, /service\.highlights\.map/)
  assert.match(services, /className="service-row-link"/)
  assert.doesNotMatch(services, /gsap|ScrollTrigger|pin:\s*true|st-ride|st-mon|st-waves|clipPath/)
  assert.match(styles, /\.service-row \{[\s\S]*?grid-template-columns: minmax\(260px, \.78fr\) minmax\(0, 1\.22fr\)/)
  assert.match(styles, /\.service-row:nth-child\(odd\) \{ grid-template-columns: minmax\(0, 1\.22fr\) minmax\(260px, \.78fr\); \}/)
  assert.match(styles, /@media \(max-width: 1023px\)[\s\S]*?\.service-row:nth-child\(odd\) \{ grid-template-columns: minmax\(0, 1\.1fr\) minmax\(0, \.9fr\); \}/)
  assert.match(styles, /\.service-row:nth-child\(even\) \.service-row-copy-panel \{ grid-column: 2; grid-row: 1; \}/)
  assert.match(styles, /@media \(max-width: 700px\) \{[\s\S]*?\.service-row \{ grid-template-columns: minmax\(0, 1fr\)/)
  assert.match(styles, /@media \(max-width: 700px\)[\s\S]*?\.service-row:nth-child\(odd\) \{ grid-template-columns: minmax\(0, 1fr\); \}/)
  assert.match(styles, /\.service-row-intro \{ grid-row: 1; \}[\s\S]*?\.service-row-visual \{ grid-row: 2; \}[\s\S]*?\.service-row-copy \{ grid-row: 3;/)
  assert.match(styles, /@media \(hover: hover\) and \(prefers-reduced-motion: no-preference\)/)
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

test('artist section presents one demo profile with editable skills and unverified credential placeholders', async () => {
  assert.match(content, /artistProfile:\s*\{[\s\S]*?name: env\.VITE_ARTIST_NAME \|\| 'Ari Vale'/)
  assert.match(content, /specialties:\s*\[[\s\S]*?Blackwork[\s\S]*?Fine line[\s\S]*?Ornamental/)
  assert.match(content, /credentials:\s*\[[\s\S]*?Certification title[\s\S]*?Issuing organization[\s\S]*?Year/)
  assert.doesNotMatch(content, /demoArtists:/)

  const artist = homePage.slice(homePage.indexOf('function Artist()'), homePage.indexOf('function WhyChooseStudio()'))
  assert.match(artist, /aria-labelledby="artist-section-title"/)
  assert.match(artist, /className="artist-visual"/)
  assert.match(artist, /className="artist-profile"/)
  assert.match(artist, /className="artist-specialties"/)
  assert.match(artist, /className="artist-credentials"/)
  assert.match(artist, /replace with verified credential details before publication/i)
  assert.match(artist, /href="#enquire"/)
  assert.match(styles, /@media \(max-width: 760px\) \{[\s\S]*?\.artist-section \{ grid-template-columns: minmax\(0, 1fr\)/)
  assert.match(homePage, /\.artist-visual, \.artist-profile/)
  await readFile(new URL('../public/images/images.jpeg', import.meta.url))
})

test('about section combines the studio approach with the supplied landscape image', async () => {
  assert.match(content, /title: 'Experienced artists'/)
  assert.match(content, /title: 'Hygiene with care'/)
  assert.match(content, /title: 'Quality materials'/)
  assert.match(content, /title: 'A considered environment'/)
  assert.match(content, /environmentImage:\s*\{\s*src: '\/images\/landscape%20studio\.jpg'/)
  assert.match(content, /alt: 'A bright salon-style interior/)
  const about = homePage.slice(homePage.indexOf('function AboutStudio()'), homePage.indexOf('function CustomerReviews()'))
  assert.match(about, /id="about"/)
  assert.match(about, /aria-labelledby="studio-approach-title"/)
  assert.match(about, /src=\{studio\.environmentImage\.src\}/)
  assert.match(about, /Every mark starts as a conversation/)
  assert.match(about, /href="#enquire"/)
  assert.doesNotMatch(about, /<video\b/)
  assert.match(homePage, /src=\{encodeURI\(studio\.heroVideo\)\}/)
  assert.match(homePage, /className="why-choose-list"/)
  assert.match(homePage, /className="why-choose-row"/)
  assert.match(styles, /\.why-choose-layout \{ display: grid; grid-template-columns: minmax\(0, \.9fr\) minmax\(0, 1\.1fr\)/)
  assert.match(styles, /\.why-environment-frame img \{[^}]*aspect-ratio: 3 \/ 2/)
  assert.match(styles, /@media \(max-width: 980px\)[\s\S]*?\.why-choose-layout \{ grid-template-columns: minmax\(0, 1fr\)/)
  assert.match(styles, /@media \(max-width: 767px\)[\s\S]*?\.why-choose-list \{ grid-template-columns: minmax\(0, 1fr\); \}/)
  await readFile(new URL('../public/images/landscape studio.jpg', import.meta.url))
  await readFile(new URL('../public/video/CINEMATIC%20TATTOO%20STUDIO%20%20HANDHELD%20B%20ROLL%20%20-%20%D0%90%D0%BD%D1%82%D0%BE%D0%BD%20%D0%92%D0%BE%D0%BB%D0%BA%D0%BE%D0%B2%D1%81%D0%BA%D0%B8%D0%B9%20(1080p,%20h264).mp4', import.meta.url))
})

test('reviews are visible sample cards with accessible ratings and demo attribution', () => {
  assert.match(content, /reviews:\s*\[[\s\S]*?name: 'Mira K\.'[\s\S]*?rating: 5[\s\S]*?quote:/)
  assert.match(content, /name: 'Rohan S\.'[\s\S]*?service: 'Blackwork'[\s\S]*?rating: 4/)
  assert.match(content, /name: 'Anya P\.'[\s\S]*?service: 'Piercing'/)
  const reviews = homePage.slice(homePage.indexOf('function ReviewCard('), homePage.indexOf('function FAQ('))
  assert.match(reviews, /Sample rating: \$\{review\.rating\} out of 5/)
  assert.match(reviews, /Fictional demo reviewer/)
  assert.match(reviews, /Fictional names, comments and ratings for layout demonstration/)
  assert.match(reviews, /reviews-supporting/)
  assert.match(styles, /\.reviews-layout \{ display: grid; grid-template-columns: minmax\(0, 1\.08fr\) minmax\(0, \.92fr\)/)
  assert.match(styles, /@media \(max-width: 767px\)[\s\S]*?\.reviews-supporting \{ grid-template-columns: minmax\(0, 1fr\); \}/)
  assert.doesNotMatch(reviews, /Aggregate rating|Verified reviews|Google review/i)
})
