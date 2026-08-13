import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import { Hero } from './components/sections/Hero'
import { FeaturedProperties } from './components/sections/FeaturedProperties'
import { WhyUs } from './components/sections/WhyUs'
import { Contact } from './components/sections/Contact'
import './App.css'

export default function App() {
  return (
    <div className="app">
      <a className="app__skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <FeaturedProperties />
        <WhyUs />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
