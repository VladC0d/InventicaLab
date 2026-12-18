import type { ReactNode } from 'react'
import { Landmark, Mail, MapPin, Phone } from 'lucide-react'
import Seo from '../components/ui/Seo'
import PageHero from '../components/ui/PageHero'
import Section from '../components/ui/Section'
import ContactForm from '../components/sections/ContactForm'
import ConsentMap from '../components/sections/ConsentMap'
import { FacebookIcon, InstagramIcon, WhatsAppIcon, YouTubeIcon } from '../components/ui/BrandIcons'
import { contactPage as p } from '../content/contact'
import { contact } from '../content/site'

function QuickLink({ href, icon, label, value, external }: { href: string; icon: ReactNode; label: string; value: string; external?: boolean }) {
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className="flex items-center gap-4 rounded-2xl border border-white/10 bg-night-700/60 p-4 transition-[transform,background-color,border-color] duration-150 ease-out hover:border-lilac/50 hover:bg-night-600 active:scale-[0.98]"
    >
      <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand/20 text-lilac">{icon}</span>
      <span className="min-w-0">
        <span className="block text-sm text-white/65">{label}</span>
        <span className="block break-words font-display text-lg font-semibold">{value}</span>
      </span>
    </a>
  )
}

export default function Contact() {
  return (
    <>
      <Seo path="/contact" />
      <PageHero eyebrow={p.heroEyebrow} title={p.heroTitle} intro={p.intro} />

      <section className="py-16 md:py-24">
        <div className="container grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-14">
          <div id="formular" className="scroll-mt-24 rounded-4xl border border-white/10 bg-night-800 p-6 md:p-10">
            <p className="mb-3 font-display text-sm font-semibold uppercase tracking-[0.2em] text-aqua">{p.form.eyebrow}</p>
            <h2 id="formular-title" className="text-3xl md:text-4xl">
              {p.form.title}
            </h2>
            <p className="mb-8 mt-3 text-white/75">{p.form.intro}</p>
            <ContactForm />
          </div>

          <aside aria-labelledby="contact-rapid-title" className="grid content-start gap-8">
            <div>
              <p className="mb-3 font-display text-sm font-semibold uppercase tracking-[0.2em] text-aqua">{p.quick.eyebrow}</p>
              <h2 id="contact-rapid-title" className="text-2xl md:text-3xl">
                {p.quick.title}
              </h2>
              <div className="mt-6 grid gap-3">
                <QuickLink href={contact.phoneHref} icon={<Phone className="h-6 w-6" aria-hidden />} label={p.quick.call.label} value={p.quick.call.value} />
                <QuickLink href={contact.whatsappHref} external icon={<WhatsAppIcon className="h-6 w-6" />} label={p.quick.whatsapp.label} value={p.quick.whatsapp.value} />
                <QuickLink href={contact.emailHref} icon={<Mail className="h-6 w-6" aria-hidden />} label={p.quick.email.label} value={p.quick.email.value} />
                <QuickLink href={contact.facebook} external icon={<FacebookIcon className="h-6 w-6" />} label={p.quick.facebook.label} value={p.quick.facebook.value} />
                <QuickLink href={contact.instagram} external icon={<InstagramIcon className="h-6 w-6" />} label={p.quick.instagram.label} value={p.quick.instagram.value} />
                <QuickLink href={contact.youtube} external icon={<YouTubeIcon className="h-6 w-6" />} label={p.quick.youtube.label} value={p.quick.youtube.value} />
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-night-700/60 p-6">
              <h3 className="flex items-center gap-2 text-xl">
                <MapPin className="h-5 w-5 text-lilac" aria-hidden />
                {p.address.title}
              </h3>
              <address className="mt-2 font-display text-lg not-italic">
                {contact.address.line}
              </address>
              <p className="mt-2 text-sm text-white/70">{p.address.note}</p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-night-700/60 p-6">
              <h3 className="flex items-center gap-2 text-xl">
                <Landmark className="h-5 w-5 text-lilac" aria-hidden />
                {p.organization.title}
              </h3>
              <ul className="mt-2 grid gap-1 text-white/75">
                {p.organization.lines.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <Section id="harta" tone="alt" eyebrow={p.map.eyebrow} title={p.map.title}>
        <ConsentMap />
      </Section>
    </>
  )
}
