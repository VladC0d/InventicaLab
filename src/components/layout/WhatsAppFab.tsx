import { WhatsAppIcon } from '../ui/BrandIcons'
import { contact } from '../../content/site'

/** Buton plutitor WhatsApp, vizibil doar pe mobil și tabletă. Stă într-un `aside`, ca să fie într-o zonă marcată a paginii. */
export default function WhatsAppFab() {
  return (
    <aside aria-label="Contact rapid" className="lg:hidden">
      <a
        href={contact.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Scrie-ne pe WhatsApp"
        className="fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-night shadow-xl shadow-black/40 transition-transform duration-150 ease-out hover:scale-105 active:scale-95"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    </aside>
  )
}
