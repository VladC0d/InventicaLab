import { useId, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import Seo from '../components/ui/Seo'
import PageHero from '../components/ui/PageHero'
import Pending from '../components/ui/Pending'
import FinalCta from '../components/sections/FinalCta'
import { faqPage as p, type FaqItem } from '../content/faq'

function FaqEntry({ item, open, onToggle }: { item: FaqItem; open: boolean; onToggle: () => void }) {
  const id = useId()
  const buttonId = `${id}-q`
  const panelId = `${id}-a`
  return (
    <li className="rounded-3xl border border-white/10 bg-night-700/60 transition-colors hover:border-lilac/40">
      <h2 className="text-lg md:text-xl">
        <button
          id={buttonId}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-4 rounded-3xl px-6 py-5 text-left font-display font-semibold"
        >
          {item.q}
          <ChevronDown
            aria-hidden
            className={`h-5 w-5 shrink-0 text-lilac transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          />
        </button>
      </h2>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={buttonId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1, transition: { duration: 0.25, ease: [0.23, 1, 0.32, 1] } }}
            exit={{ height: 0, opacity: 0, transition: { duration: 0.18, ease: [0.23, 1, 0.32, 1] } }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-6 text-white/80">
              <Pending value={item.a} />
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  )
}

export default function Faq() {
  // prima întrebare deschisă, ca să fie clar că se pot deschide
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  return (
    <>
      <Seo path="/intrebari" />
      <PageHero eyebrow="Întrebări frecvente" title="Întrebările părinților" intro={p.intro} />

      <section aria-label="Întrebări și răspunsuri" className="py-16 md:py-24">
        <ul className="container grid max-w-3xl gap-3">
          {p.items.map((item, i) => (
            <FaqEntry
              key={item.q}
              item={item}
              open={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </ul>
      </section>

      <FinalCta />
    </>
  )
}
