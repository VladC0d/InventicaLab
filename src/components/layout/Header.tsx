import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Phone, X } from 'lucide-react'
import Logo from '../ui/Logo'
import Button from '../ui/Button'
import { contact, ctaNav, mainNav } from '../../content/site'

/** Curba de sertar (iOS): pornește repede și se așază lin. */
const drawerEase = [0.32, 0.72, 0, 1] as const

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `block rounded-xl px-4 py-3 font-display text-lg font-medium transition-colors ${
    isActive ? 'bg-white/10 text-white' : 'text-white/75 hover:bg-white/5 hover:text-white'
  }`

/**
 * Header cu meniu hamburger în stânga sus, pe toate dimensiunile de ecran.
 * Meniul se deschide ca un panou lateral din stânga; cât e deschis, restul paginii e `inert`.
 */
export default function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const toggleRef = useRef<HTMLButtonElement>(null)
  const firstLinkRef = useRef<HTMLAnchorElement>(null)

  // închide meniul la schimbarea paginii
  useEffect(() => setOpen(false), [pathname])

  // la deschidere: focus pe primul link, Escape închide, blocăm scroll-ul paginii
  useEffect(() => {
    if (!open) return
    firstLinkRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    // conținutul de sub meniu devine inactiv: Tab și cititoarele de ecran rămân în header și în meniu
    const behind = Array.from(document.querySelectorAll<HTMLElement>('#main, body > #root footer, body > #root aside'))
    behind.forEach((el) => (el.inert = true))
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      behind.forEach((el) => (el.inert = false))
    }
  }, [open])

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/5 bg-night/85 backdrop-blur-md">
        <div className="flex h-16 items-center gap-3 px-4 md:h-20 md:px-6">
          <button
            ref={toggleRef}
            type="button"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white hover:bg-white/10"
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? 'Închide meniul' : 'Deschide meniul'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>

          <Link to="/" aria-label="InventicaLab, pagina principală" className="rounded-xl">
            <Logo />
          </Link>
        </div>
      </header>

      {/* Panoul stă în afara <header>: backdrop-blur ar face din header containerul
          elementelor `fixed`, iar panoul nu s-ar mai vedea. */}
      <AnimatePresence>
        {open && (
          <>
            {/* fundal întunecat; click pe el închide meniul */}
            <motion.div
              aria-hidden
              className="fixed inset-x-0 bottom-0 top-16 z-40 bg-black/60 md:top-20"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { duration: 0.25, ease: 'easeOut' } }}
              exit={{ opacity: 0, transition: { duration: 0.18, ease: 'easeOut' } }}
              onClick={() => setOpen(false)}
            />
            <motion.nav
              id="site-menu"
              aria-label="Navigație principală"
              className="fixed bottom-0 left-0 top-16 z-50 w-full overflow-y-auto border-r border-white/10 bg-night shadow-2xl shadow-black/50 sm:w-80 md:top-20"
              initial={{ x: '-100%' }}
              animate={{ x: 0, transition: { duration: 0.3, ease: drawerEase } }}
              exit={{ x: '-100%', transition: { duration: 0.2, ease: drawerEase } }}
            >
              <ul className="flex flex-col gap-1 p-4">
                {mainNav.map((item, i) => (
                  <li key={item.to}>
                    <NavLink
                      ref={i === 0 ? firstLinkRef : undefined}
                      to={item.to}
                      end={item.to === '/'}
                      onClick={() => setOpen(false)}
                      className={linkClass}
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
                <li className="mt-4 flex flex-col gap-3 px-1">
                  <Button to={ctaNav.to} variant="accent" onClick={() => setOpen(false)}>
                    {ctaNav.label}
                  </Button>
                  <Button href={contact.phoneHref} variant="outline">
                    <Phone className="h-5 w-5" aria-hidden />
                    {contact.phoneDisplay}
                  </Button>
                </li>
              </ul>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
