import { Outlet } from 'react-router-dom'
import { Header } from './Header'
import { Footer } from './Footer'
import { ScrollToTop } from './ScrollToTop'
import './Layout.css'

export function Layout() {
  return (
    <div className="layout">
      <ScrollToTop />
      <a className="layout__skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main className="layout__main" id="main">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
