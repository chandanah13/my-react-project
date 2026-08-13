import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/** Scrolls to the top on navigation, or to the target section when the URL carries a hash. */
export function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }

    window.scrollTo({ top: 0 })
  }, [pathname, hash])

  return null
}
