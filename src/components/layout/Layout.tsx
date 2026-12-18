import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import Header from './Header'
import Footer from './Footer'
import WhatsAppFab from './WhatsAppFab'

export default function Layout() {
  const { pathname, hash } = useLocation()

  // pagină nouă: revenim sus; dacă linkul are #ancoră, derulăm la secțiunea respectivă
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (el) {
        el.scrollIntoView({ behavior: 'instant' })
        return
      }
    }
    // `instant`: altfel scroll-behavior: smooth din CSS ar derula vizibil până sus
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, hash])

  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#main" className="skip-link">
        Sari la conținut
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppFab />
    </div>
  )
}
