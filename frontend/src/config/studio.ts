const env = import.meta.env

export const studio = {
  name: env.VITE_STUDIO_NAME || '[Studio Name]',
  logo: '/logo/images.jpeg',
  heroVideo: '/video/CINEMATIC TATTOO STUDIO  HANDHELD B ROLL  - Антон Волковский (1080p, h264).mp4',
  artist: env.VITE_ARTIST_NAME || '[Artist Name]',
  city: env.VITE_STUDIO_CITY || 'Chikhli, Buldhana',
  address: env.VITE_STUDIO_ADDRESS || 'Maharashtra - 443201',
  phone: env.VITE_PHONE_NUMBER || '+918262939584',
  whatsappNumber: env.VITE_WHATSAPP_NUMBER || '918262939584',
  instagramUrl: env.VITE_INSTAGRAM_URL || 'https://www.instagram.com/mayuresh_mahimane/?hl=en',
  googleMapsUrl: env.VITE_GOOGLE_MAPS_URL || 'https://maps.app.goo.gl/XtuZ2r85gNpJuq6A8',
  appointmentMessage: 'Hello, I would like to enquire about getting a tattoo. My idea is [Tattoo Idea]. Preferred placement: [Placement]. Approximate size: [Size]. Please share the details and appointment availability.',
  notice: 'A considered space for custom work. Studio details shown here are placeholders for demonstration.',
  styles: [
    { number: '01', title: 'Blackwork', detail: 'Bold silhouettes, controlled negative space and graphic contrast built to hold their shape over time.' },
    { number: '02', title: 'Fine line', detail: 'Quiet detail, measured spacing and precise contours for intimate pieces and delicate compositions.' },
    { number: '03', title: 'Realism', detail: 'Depth, texture and tonal contrast for portraits, natural subjects and detailed reference-led work.' },
    { number: '04', title: 'Ornamental', detail: 'Symmetry, rhythm and pattern designed around the natural movement of the body.' },
    { number: '05', title: 'Cover up', detail: 'A thoughtful redesign that uses scale, structure and existing marks to create a cohesive new composition.' },
    { number: '06', title: 'Large scale', detail: 'Full sleeves, back pieces and body compositions planned as a complete, balanced project.' },
  ],
  process: [
    { number: '01', title: 'Share the idea', detail: 'Send your concept, meaning, placement, approximate size and any visual references that explain the direction.' },
    { number: '02', title: 'Shape the design', detail: 'The artist considers scale, body movement and detail, then develops a custom composition around the brief.' },
    { number: '03', title: 'Prepare the session', detail: 'After the direction is agreed, confirm timing, comfort needs, clothing and practical details before the appointment.' },
    { number: '04', title: 'Finish with care', detail: 'The session concludes with placement checks and specific aftercare guidance supplied by the tattoo artist.' },
  ],
  services: [
    { number: '01', title: 'Custom design', detail: 'Original artwork developed around your idea, placement and scale.' },
    { number: '02', title: 'Cover work', detail: 'A considered redesign shaped around the existing tattoo and available space.' },
    { number: '03', title: 'Studio consultation', detail: 'A direct conversation to establish direction, sizing and next steps.' },
  ],
  whyChooseUs: [
    { number: '01', title: 'Personal from the start', detail: 'Your idea and references shape an original direction, considered for your placement and scale.' },
    { number: '02', title: 'Designed for placement', detail: 'The composition takes body movement, available space and the level of detail into account.' },
    { number: '03', title: 'Clear next steps', detail: 'Discuss the idea, design direction and practical details before arranging an appointment.' },
  ],
  demoArtists: [
    { name: 'Artist 01', role: 'Blackwork & line', image: '/images/images.jpeg' },
    { name: 'Artist 02', role: 'Realism & large scale', image: '/images/images%20(1).jpeg' },
    { name: 'Artist 03', role: 'Ornamental & custom', image: '/images/images%20(3).jpeg' },
  ],
  faqs: [
    { question: 'How do I start an enquiry?', answer: 'Send a short description, placement, approximate size, and any references you have. The studio can follow up with questions.' },
    { question: 'Can I bring a reference image?', answer: 'Yes. References help explain mood and direction. The final artwork should be developed for your placement with the artist.' },
    { question: 'What should I know about aftercare?', answer: 'Follow the specific aftercare instructions provided by your tattoo artist. If you have a concern about healing, contact a qualified health professional.' },
  ],
} as const

function validHttpsUrl(value: string): string | null {
  try {
    const url = new URL(value)
    return url.protocol === 'https:' ? url.toString() : null
  } catch {
    return null
  }
}

const whatsappDigits = studio.whatsappNumber.replace(/\D/g, '')

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(message)}`
}

export const studioLinks = {
  whatsapp: /^\d{7,15}$/.test(whatsappDigits) ? buildWhatsAppUrl(studio.appointmentMessage) : null,
  instagram: validHttpsUrl(studio.instagramUrl),
  map: validHttpsUrl(studio.googleMapsUrl),
  phone: studio.phone && /^\+?[\d\s().-]{7,20}$/.test(studio.phone) ? `tel:${studio.phone.replace(/[^+\d]/g, '')}` : null,
} as const

export const portfolio = [
  { src: '/images/images.jpeg', alt: 'Detailed blackwork tattoo running down a forearm', title: 'Fine detail', style: 'Blackwork' },
  { src: '/images/images%20(1).jpeg', alt: 'Intricate dark illustrative tattoo on an arm', title: 'Illustrative', style: 'Blackwork' },
  { src: '/images/images%20(2).jpeg', alt: 'Geometric tattoo sleeve seen on a person outdoors', title: 'Form in motion', style: 'Geometric' },
  { src: '/images/images%20(3).jpeg', alt: 'Large ornamental back tattoo with a bold symmetrical mask design', title: 'Body composition', style: 'Large scale' },
] as const

export const galleryCategories = ['Tattoo Art', 'Tattoo Removal', 'Piercing'] as const
export type GalleryCategory = (typeof galleryCategories)[number]
export type GalleryImage = {
  id: string
  src: string
  alt: string
  title: string
  description: string
  category: GalleryCategory
}

export const galleryImages = [
  ...portfolio.map((image, index) => ({
    id: `tattoo-art-${index + 1}`,
    src: image.src,
    alt: image.alt,
    title: image.title,
    description: image.alt,
    category: 'Tattoo Art' as const,
  })),
  {
    id: 'tattoo-removal-1',
    src: '/images/What-Is-Laser-Tattoo-Removal.webp',
    alt: 'Laser treatment applied to an arm tattoo during a removal session',
    title: 'Focused treatment',
    description: 'A close reference to the equipment and process used in tattoo removal.',
    category: 'Tattoo Removal',
  },
  {
    id: 'tattoo-removal-2',
    src: '/images/laser-tattoo-removal.webp',
    alt: 'A treatment device positioned over a tattoo on an arm',
    title: 'Treatment detail',
    description: 'A closer look at a laser device positioned over a tattoo.',
    category: 'Tattoo Removal',
  },
  {
    id: 'piercing-1',
    src: '/images/piercing1.webp',
    alt: 'A close-up of an ear with several small stud piercings',
    title: 'Curated placement',
    description: 'A considered combination of small lobe and cartilage piercings.',
    category: 'Piercing',
  },
  {
    id: 'piercing-2',
    src: '/images/piercing2.webp',
    alt: 'An ear with decorative cartilage and lobe piercings',
    title: 'Piercing study',
    description: 'A composition of decorative cartilage and lobe jewellery.',
    category: 'Piercing',
  },
] satisfies readonly GalleryImage[]

export const featuredGalleryImages = galleryCategories
  .map((category) => galleryImages.find((image) => image.category === category))
  .filter((image): image is NonNullable<(typeof galleryImages)[number]> => image !== undefined)
