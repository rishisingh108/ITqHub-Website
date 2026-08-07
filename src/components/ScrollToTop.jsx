import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Scrolls the window to the top every time the route (pathname) changes.
 * React Router keeps the browser's natural scroll position by default,
 * which makes new pages open wherever the previous page was scrolled to.
 * This component fixes that — place it once inside <BrowserRouter>.
 */
export default function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}
