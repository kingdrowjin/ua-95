import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { log } from '../lib/logger.js'
import Topbar from './Topbar.jsx'
import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'
import Preloader from './Preloader.jsx'
import CursorGlow from './CursorGlow.jsx'
import BackToTop from './BackToTop.jsx'

export default function Layout() {
  const { pathname, hash } = useLocation()

  // Track every page view.
  useEffect(() => { log.router('Page view: ' + pathname + (hash || '')) }, [pathname, hash])

  // Scroll to top on route change, or to the #hash target if present.
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); return }
    }
    window.scrollTo({ top: 0 })
  }, [pathname, hash])

  return (
    <>
      <Preloader />
      <CursorGlow />
      <Topbar />
      <Navbar />
      {/* key re-mounts the page → route-fade replays on every navigation */}
      <main key={pathname} className="route-fade">
        <Outlet />
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}
