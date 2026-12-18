import { useState } from 'react'
import { ExternalLink, MapPin } from 'lucide-react'
import Button from '../ui/Button'
import { contactPage } from '../../content/contact'
import { contact } from '../../content/site'

const t = contactPage.map

/**
 * Harta Google se încarcă abia după ce vizitatorul o cere, ca Google să nu primească date fără acordul lui.
 * Până atunci afișăm o hartă desenată în stil circuit.
 */
export default function ConsentMap() {
  const [loaded, setLoaded] = useState(false)
  const { street, city, postalCode } = contact.address

  if (loaded) {
    return (
      <div className="overflow-hidden rounded-4xl border border-white/10">
        <iframe
          title={t.iframeTitle}
          src={contact.mapsEmbedUrl}
          className="block aspect-[4/3] w-full md:aspect-[21/9]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    )
  }

  return (
    <div className="relative overflow-hidden rounded-4xl border border-white/10 bg-night-700">
      <svg aria-hidden className="absolute inset-0 h-full w-full" viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" fill="none">
        <g stroke="#A78BFA" strokeOpacity="0.25" strokeWidth="2" strokeLinecap="round">
          <path d="M0 80h220l40 40h160l30-30h350" />
          <path d="M0 250h140l50-50h150l40 40h420" />
          <path d="M300 0v80M300 160v180M560 0v120l-40 40v180" />
        </g>
        <g fill="#16112A" stroke="#A78BFA" strokeOpacity="0.5" strokeWidth="2">
          <circle cx="260" cy="120" r="6" />
          <circle cx="450" cy="90" r="6" />
          <circle cx="190" cy="200" r="6" />
          <circle cx="380" cy="240" r="6" />
        </g>
      </svg>
      <div className="relative flex min-h-[18rem] flex-col items-center justify-center gap-4 px-6 py-12 text-center">
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-brand text-white shadow-lg shadow-brand/40">
          <MapPin className="h-7 w-7" aria-hidden />
        </span>
        <p className="font-display text-xl">
          {street}, {city} {postalCode}
        </p>
        <p className="max-w-md text-sm text-white/70">{t.consentText}</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button onClick={() => setLoaded(true)}>{t.load}</Button>
          <Button href={contact.mapsUrl} variant="outline">
            <ExternalLink className="h-5 w-5" aria-hidden />
            {t.open}
          </Button>
        </div>
      </div>
    </div>
  )
}
