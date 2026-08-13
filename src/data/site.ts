export interface NavLink {
  label: string
  to: string
}

export const navLinks: NavLink[] = [
  { label: 'Home', to: '/' },
  { label: 'Properties', to: '/properties' },
  { label: 'Why Us', to: '/#why-us' },
  { label: 'Contact', to: '/#contact' },
]

export const siteConfig = {
  name: 'Sri Krishna Real Estate',
  shortName: 'SKRE',
  tagline: 'Trusted homes, honest advice — since 1998.',
  description:
    'Sri Krishna Real Estate helps families and businesses buy, sell and rent property across Bengaluru with clear titles, fair pricing and end-to-end paperwork support.',
  phone: '+91 98450 12345',
  email: 'hello@srikrishnarealestate.in',
  address: '#42, 3rd Cross, Jayanagar 4th Block, Bengaluru 560011',
  hours: 'Mon – Sat, 9:30 AM to 7:00 PM',
  stats: [
    { value: '1,200+', label: 'Properties closed' },
    { value: '27 yrs', label: 'In the market' },
    { value: '4.8/5', label: 'Client rating' },
  ],
  services: [
    {
      title: 'Verified listings',
      description:
        'Every property is title-checked and physically visited before it reaches our listing page.',
    },
    {
      title: 'Home loan assistance',
      description:
        'Tie-ups with leading banks and NBFCs to get you the best sanctioned rate without the paperwork chase.',
    },
    {
      title: 'End-to-end paperwork',
      description:
        'Agreement drafting, registration, khata transfer and possession handover handled by our in-house team.',
    },
  ],
} as const

export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`

export const whatsappHref = (phone: string, message: string) =>
  `https://wa.me/${phone.replace(/[^\d]/g, '')}?text=${encodeURIComponent(message)}`

export const mapsHref = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`
