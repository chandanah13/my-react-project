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
  tagline: 'Land · Empty Sites · Buildings — since 2012',
  description:
    'Sri Krishna Real Estate helps families and businesses buy and sell land, empty sites and buildings across Bangalore South and Bangalore West — with clear titles, fair pricing and complete paperwork support.',
  phone: '+91 8310369797',
  whatsapp: '+91 8310369797',
  email: 'premrajact@gmail.com',
  address:
    'No. 1, Aradhya Arcade, KNS Aradhya Layout, Kommagatta Village, Kommagatta Main Road, Kengeri, Bangalore – 560060',
  shortAddress: 'Kengeri, Bangalore',
  hours: 'Monday to Sunday, 8:00 AM to 8:00 PM',
  serviceArea: 'Serving Bangalore South & Bangalore West',
  established: 2012,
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
      'Documented deals, honest pricing and no hidden brokerage on either side since 2012.',
    icon: '🤝',
  },
  {
    title: 'Prime Locations',
    description: 'Handpicked land, sites and buildings across Bangalore South and Bangalore West.',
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
  {
    value: `${new Date().getFullYear() - 2012}+`,
    label: 'Years in the market',
  },
  { value: '850+', label: 'Happy families' },
  { value: '4.8/5', label: 'Client rating' },
]

export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`

export const whatsappHref = (phone: string, message: string) =>
  `https://wa.me/${phone.replace(/[^\d]/g, '')}?text=${encodeURIComponent(message)}`

export const mapsHref = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`
