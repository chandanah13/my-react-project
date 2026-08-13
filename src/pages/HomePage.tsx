import { Hero } from '../components/sections/Hero'
import { FeaturedProperties } from '../components/sections/FeaturedProperties'
import { WhyUs } from '../components/sections/WhyUs'
import { Contact } from '../components/sections/Contact'

export function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedProperties />
      <WhyUs />
      <Contact />
    </>
  )
}
