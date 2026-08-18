import { Hero } from '../components/sections/Hero'
import { TrustBar } from '../components/sections/TrustBar'
import { About } from '../components/sections/About'
import { Services } from '../components/sections/Services'
import { FeaturedProperties } from '../components/sections/FeaturedProperties'
import { Categories } from '../components/sections/Categories'
import { WhyUs } from '../components/sections/WhyUs'
import { Stats } from '../components/sections/Stats'
import { Gallery } from '../components/sections/Gallery'
import { Contact } from '../components/sections/Contact'

export function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <About />
      <Services />
      <Categories />
      <FeaturedProperties />
      <WhyUs />
      <Stats />
      <Gallery />
      <Contact />
    </>
  )
}
