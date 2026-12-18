import { useMemo, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Seo from '../components/ui/Seo'
import PageHero from '../components/ui/PageHero'
import Button from '../components/ui/Button'
import Reveal from '../components/ui/Reveal'
import { FacebookIcon } from '../components/ui/BrandIcons'
import Lightbox, { type LightboxImage } from '../components/sections/Lightbox'
import FeedPostCard from '../components/sections/FeedPostCard'
import { feedCategories, feedPage as p, feedPosts, type FeedCategory, type FeedPost } from '../content/feed'

type Filter = FeedCategory | 'all'

export default function Gallery() {
  const [filter, setFilter] = useState<Filter>('all')
  const [shown, setShown] = useState(p.pageSize)
  const [lightbox, setLightbox] = useState<{ images: LightboxImage[]; index: number } | null>(null)

  const filtered = useMemo(
    () => (filter === 'all' ? feedPosts : feedPosts.filter((post) => post.category === filter)),
    [filter],
  )
  const visible = filtered.slice(0, shown)

  const filters: { value: Filter; label: string }[] = [
    { value: 'all', label: p.allLabel },
    ...feedCategories.map((c) => ({ value: c, label: c })),
  ]

  const selectFilter = (value: Filter) => {
    setFilter(value)
    setShown(p.pageSize)
  }

  const openImage = (post: FeedPost, index: number) =>
    setLightbox({ images: post.media.filter((m) => m.type === 'image'), index })

  return (
    <>
      <Seo path="/galerie" />
      <PageHero eyebrow="Galerie" title="Din atelierele noastre" intro={p.intro} />

      <section aria-label="Postări" className="py-12 md:py-20">
        <div className="container max-w-2xl">
          <div role="group" aria-label="Filtrează după categorie" className="mb-8 flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f.value}
                type="button"
                aria-pressed={filter === f.value}
                onClick={() => selectFilter(f.value)}
                className={`min-h-[44px] rounded-full px-5 py-2 font-display font-semibold transition-[color,background-color,border-color,transform] duration-150 ease-out active:scale-[0.97] ${
                  filter === f.value
                    ? 'bg-brand text-white'
                    : 'border border-white/15 text-white/75 hover:border-lilac hover:text-white'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <ul className="grid gap-6">
            {visible.map((post, i) => (
              <Reveal as="li" key={post.id}>
                <FeedPostCard post={post} onOpenImage={openImage} priority={i === 0} />
              </Reveal>
            ))}
          </ul>

          <div className="mt-10 flex flex-col items-center gap-4">
            {shown < filtered.length && (
              <Button variant="outline" onClick={() => setShown((n) => n + p.pageSize)}>
                {p.loadMore} ({filtered.length - shown})
              </Button>
            )}
            <Button href={p.facebookUrl} variant="accent">
              <FacebookIcon className="h-5 w-5" />
              {p.allOnFacebook}
            </Button>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {lightbox && (
          <Lightbox
            items={lightbox.images}
            index={lightbox.index}
            onClose={() => setLightbox(null)}
            onNavigate={(index) => setLightbox((lb) => (lb ? { ...lb, index } : lb))}
          />
        )}
      </AnimatePresence>
    </>
  )
}
