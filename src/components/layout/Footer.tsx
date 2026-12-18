import { Link } from 'react-router'
import { Mail, MapPin, Phone } from 'lucide-react'
import Logo from '../ui/Logo'
import { FacebookIcon, InstagramIcon, WhatsAppIcon, YouTubeIcon } from '../ui/BrandIcons'
import { contact, legalNav, mainNav, site } from '../../content/site'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-white/10 bg-night-800">
      <div className="container grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <Logo />
          <p className="mt-4 max-w-sm text-white/75">{site.slogan}</p>
          <p className="mt-2 text-sm text-white/60">{site.tagline}</p>
          <p className="mt-6 text-sm text-white/60">Urmărește-ne</p>
          <ul className="mt-2 flex gap-2">
            {[
              { href: contact.facebook, label: 'Facebook', Icon: FacebookIcon },
              { href: contact.instagram, label: 'Instagram', Icon: InstagramIcon },
              { href: contact.youtube, label: 'YouTube', Icon: YouTubeIcon },
            ].map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`InventicaLab pe ${label}`}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 text-white/80 transition-[transform,background-color,color] duration-150 ease-out hover:bg-white/10 hover:text-white active:scale-95"
                >
                  <Icon className="h-5 w-5" />
                </a>
              </li>
            ))}
          </ul>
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
                {contact.address.line}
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
