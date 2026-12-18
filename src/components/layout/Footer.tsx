import { Link } from 'react-router'
import { Mail, MapPin, Phone } from 'lucide-react'
import Logo from '../ui/Logo'
import { FacebookIcon, WhatsAppIcon } from '../ui/BrandIcons'
import { contact, legalNav, mainNav, site } from '../../content/site'

export default function Footer() {
  const year = new Date().getFullYear()
  const { street, city, postalCode } = contact.address

  return (
    <footer className="border-t border-white/10 bg-night-800">
      <div className="container grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <Logo />
          <p className="mt-4 max-w-sm text-white/75">{site.slogan}</p>
          <p className="mt-2 text-sm text-white/60">{site.tagline}</p>
          <a
            href={contact.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-xl px-1 py-1 text-white/75 hover:text-white"
          >
            <FacebookIcon className="h-5 w-5" />
            Urmărește-ne pe Facebook
          </a>
        </div>

        <nav aria-label="Linkuri subsol">
          <h2 className="mb-4 text-lg">Navigare</h2>
          <ul className="grid gap-2">
            {[...mainNav, { to: '/contact', label: 'Contact & Înscriere' }].map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="rounded text-white/70 hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="mb-4 text-lg">Contact</h2>
          <address className="grid gap-3 not-italic text-white/75">
            <a href={contact.phoneHref} className="flex items-center gap-3 rounded hover:text-white">
              <Phone className="h-5 w-5 shrink-0 text-lilac" aria-hidden />
              {contact.phoneDisplay}
            </a>
            <a
              href={contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded hover:text-white"
            >
              <WhatsAppIcon className="h-5 w-5 shrink-0 text-lilac" />
              WhatsApp
            </a>
            <a href={contact.emailHref} className="flex items-center gap-3 rounded break-all hover:text-white">
              <Mail className="h-5 w-5 shrink-0 text-lilac" aria-hidden />
              {contact.email}
            </a>
            <p className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-lilac" aria-hidden />
              <span>
                {street}, {city} {postalCode}
              </span>
            </p>
          </address>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container flex flex-col gap-2 py-6 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {site.name}. Toate drepturile rezervate.</p>
          <ul className="flex gap-4">
            {legalNav.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="rounded hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
