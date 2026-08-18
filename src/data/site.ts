export interface NavLink {
  label: string
  to: string
}

export const navLinks: NavLink[] = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/#about' },
  { label: 'Services', to: '/#services' },
  { label: 'Land', to: '/land' },
  { label: 'Empty Sites', to: '/empty-sites' },
  { label: 'Buildings', to: '/buildings' },
  { label: 'Gallery', to: '/#gallery' },
  { label: 'Contact Us', to: '/#contact' },
]

export interface SocialLink {
  label: string
  href: string
  icon: string
}

export const socialLinks: SocialLink[] = [
  { label: 'Facebook', href: 'https://www.facebook.com/', icon: 'f' },
  { label: 'Instagram', href: 'https://www.instagram.com/', icon: 'ig' },
  { label: 'YouTube', href: 'https://www.youtube.com/', icon: '▶' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/', icon: 'in' },
]

export const siteConfig = {
  name: 'Sri Krishna Real Estate',
  shortName: 'SKRE',
  tagline: 'Land · Sites · Buildings — since 1998',
  description:
    'Sri Krishna Real Estate helps families, farmers and businesses buy and sell land, empty sites and buildings across Bengaluru and around Karnataka — with clear titles, fair pricing and complete paperwork support.',
  phone: '+91 98450 12345',
  email: 'hello@srikrishnarealestate.in',
  address: '#42, 3rd Cross, Jayanagar 4th Block, Bengaluru 560011',
  shortAddress: 'Jayanagar 4th Block, Bengaluru',
  hours: 'Mon – Sat, 9:30 AM to 7:00 PM',
} as const

export interface TrustItem {
  title: string
  description: string
  icon: string
}

export const trustItems: TrustItem[] = [
  {
    title: 'Trusted & Transparent',
    description:
      'Twenty-seven years of documented deals, honest pricing and no hidden brokerage on either side.',
    icon: '🤝',
  },
  {
    title: 'Prime Locations',
    description:
      'Handpicked land, sites and buildings along Bengaluru’s fastest growing corridors and ring roads.',
    icon: '📍',
  },
  {
    title: 'Clear Titles',
    description:
      'Every listing is verified for khata, encumbrance certificate and conversion order before it goes live.',
    icon: '📜',
  },
  {
    title: 'Best Investment',
    description:
      'Guidance on appreciation, rental yield and resale so your money goes into the right asset.',
    icon: '📈',
  },
]

export interface ServiceItem {
  title: string
  description: string
  icon: string
  to: string
}

export const services: ServiceItem[] = [
  {
    title: 'Land',
    description:
      'Agricultural, converted and farmhouse land parcels with verified survey numbers and clean revenue records.',
    icon: '🌾',
    to: '/land',
  },
  {
    title: 'Residential / Empty Sites',
    description:
      'BBMP, BDA and approved-layout sites ready for construction, from 20x30 to corner and premium dimensions.',
    icon: '🏗️',
    to: '/empty-sites',
  },
  {
    title: 'Commercial Sites',
    description:
      'Highway-facing and high-street commercial plots suited to showrooms, offices and rental developments.',
    icon: '🏢',
    to: '/empty-sites',
  },
  {
    title: 'Buildings',
    description:
      'Apartments, villas, independent houses and commercial buildings — ready to move in or income generating.',
    icon: '🏠',
    to: '/buildings',
  },
  {
    title: 'Legal Assistance',
    description:
      'Title verification, agreement drafting, registration, khata transfer and loan paperwork handled in house.',
    icon: '⚖️',
    to: '/#contact',
  },
]

export const whyUsPoints = [
  {
    title: 'A family-run local team',
    description:
      'The advisor who shows you the property is the person who hands over the documents — no call centres, no handoffs.',
  },
  {
    title: 'Physically verified listings',
    description:
      'We walk every site and read every document before it reaches this website, so what you see is what you buy.',
  },
  {
    title: 'End-to-end paperwork',
    description:
      'Sale agreement, registration, khata transfer and possession handover are all managed by our in-house desk.',
  },
  {
    title: 'Home & plot loan support',
    description:
      'Tie-ups with leading banks and NBFCs get you a sanctioned rate without chasing branches yourself.',
  },
]

export const businessStats = [
  { value: '1,200+', label: 'Deals closed' },
  { value: '27', label: 'Years in the market' },
  { value: '850+', label: 'Happy families' },
  { value: '4.8/5', label: 'Client rating' },
]

export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`

export const whatsappHref = (phone: string, message: string) =>
  `https://wa.me/${phone.replace(/[^\d]/g, '')}?text=${encodeURIComponent(message)}`

export const mapsHref = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`
