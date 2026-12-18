import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

export type LightboxImage = { src: string; alt: string; width: number; height: number }

type LightboxProps = {
  items: LightboxImage[]
  index: number
  onClose: () => void
  onNavigate: (index: number) => void
}

/**
 * Vizualizare mărită: Escape închide, săgețile ←/→ navighează, focusul rămâne în dialog
 * și revine pe elementul de dinainte la închidere.
 */
export default function Lightbox({ items, index, onClose, onNavigate }: LightboxProps) {
  const item = items[index]
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  const prev = () => onNavigate((index - 1 + items.length) % items.length)
  const next = () => onNavigate((index + 1) % items.length)

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
      previouslyFocused?.focus()
    }
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowLeft') prev()
      else if (e.key === 'ArrowRight') next()
      else if (e.key === 'Tab' && dialogRef.current) {
        // focusul nu iese din dialog
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>('button')
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  })

  const roundButton =
    'absolute z-10 inline-flex h-12 w-12 items-center justify-center rounded-full bg-night/80 text-white ring-1 ring-white/20 transition-[transform,background-color] duration-150 ease-out hover:bg-night active:scale-95'

  return (
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${item.alt} (${index + 1} din ${items.length})`}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4 md:p-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.2, ease: 'easeOut' } }}
      exit={{ opacity: 0, transition: { duration: 0.15, ease: 'easeOut' } }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <button ref={closeRef} type="button" onClick={onClose} aria-label="Închide" className={`${roundButton} right-4 top-4`}>
        <X className="h-6 w-6" />
      </button>

      {items.length > 1 && (
        <>
          <button type="button" onClick={prev} aria-label="Poza anterioară" className={`${roundButton} left-3 top-1/2 -translate-y-1/2 md:left-6`}>
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button type="button" onClick={next} aria-label="Poza următoare" className={`${roundButton} right-3 top-1/2 -translate-y-1/2 md:right-6`}>
            <ChevronRight className="h-6 w-6" />
          </button>
        </>
      )}

      <motion.figure
        className="flex max-h-full w-full max-w-5xl flex-col items-center"
        initial={{ scale: 0.97, opacity: 0 }}
        animate={{ scale: 1, opacity: 1, transition: { duration: 0.25, ease: [0.23, 1, 0.32, 1] } }}
        exit={{ scale: 0.98, opacity: 0, transition: { duration: 0.15, ease: 'easeOut' } }}
      >
        <img
          src={item.src}
          alt={item.alt}
          width={item.width}
          height={item.height}
          className="max-h-[78vh] w-auto rounded-2xl object-contain"
        />
        <figcaption className="mt-4 text-center text-white/80">
          {item.alt}
          {items.length > 1 && (
            <span className="ml-2 text-white/50">
              · {index + 1}/{items.length}
            </span>
          )}
        </figcaption>
      </motion.figure>
    </motion.div>
  )
}
