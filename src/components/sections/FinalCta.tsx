import { Phone } from 'lucide-react'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'
import RobotMascot from '../ui/RobotMascot'
import { WhatsAppIcon } from '../ui/BrandIcons'
import { finalCta } from '../../content/home'
import { contact } from '../../content/site'

export default function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="py-16 md:py-24">
      <div className="container">
        <Reveal>
          <div className="relative overflow-hidden rounded-4xl bg-gradient-to-br from-brand via-brand-dark to-night-600 px-6 py-12 md:px-14 md:py-16">
            <svg aria-hidden className="absolute inset-0 h-full w-full opacity-25" viewBox="0 0 800 300" preserveAspectRatio="none" fill="none">
              <g stroke="#fff" strokeWidth="1.5">
                <path d="M0 60h200l30 30h120M800 240H560l-30-30H420" />
              </g>
              <g fill="#fff">
                <circle cx="350" cy="90" r="4" />
                <circle cx="420" cy="210" r="4" />
              </g>
            </svg>
            <div className="relative grid items-center gap-8 md:grid-cols-[1fr_auto]">
              <div>
                <h2 id="cta-title" className="text-3xl md:text-4xl">
                  {finalCta.title}
                </h2>
                <p className="mt-3 max-w-xl text-lg text-white/85">{finalCta.text}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button href={contact.phoneHref} variant="accent">
                    <Phone className="h-5 w-5" aria-hidden />
                    Sună: {contact.phoneDisplay}
                  </Button>
                  <Button href={contact.whatsappHref} variant="outline" className="border-white/70 hover:border-white">
                    <WhatsAppIcon className="h-5 w-5" />
                    Scrie-ne pe WhatsApp
                  </Button>
                </div>
              </div>
              <div className="group hidden w-40 md:block lg:w-48">
                <RobotMascot className="h-auto w-full" />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
