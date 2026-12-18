import { Fragment, useId, useState } from 'react'
import { ExternalLink, MapPin, Play } from 'lucide-react'
import RobotMascot from '../ui/RobotMascot'
import Pending from '../ui/Pending'
import { FacebookIcon } from '../ui/BrandIcons'
import { feedPage, type FeedMedia, type FeedPost } from '../../content/feed'

const LONG_TEXT = 280

/** Textul postării: păstrează rândurile noi și colorează hashtag-urile. */
function PostText({ text }: { text: string }) {
  return (
    <>
      {text.split('\n').map((line, i) => (
        <Fragment key={i}>
          {i > 0 && <br />}
          {line.split(/(#[\p{L}\p{N}_]+)/u).map((part, k) =>
            part.startsWith('#') ? (
              <span key={k} className="text-lilac">
                {part}
              </span>
            ) : (
              <Fragment key={k}>{part}</Fragment>
            ),
          )}
        </Fragment>
      ))}
    </>
  )
}

/** Așezarea pozelor în funcție de câte sunt (ca pe rețelele sociale). */
function tileClass(count: number, index: number) {
  if (count === 1) return 'col-span-6'
  if (count === 2) return 'col-span-3 aspect-[4/5]'
  if (count === 3) return index === 0 ? 'col-span-6 aspect-video' : 'col-span-3 aspect-square'
  if (count === 4) return 'col-span-3 aspect-square'
  return index < 2 ? 'col-span-3 aspect-square' : 'col-span-2 aspect-square'
}

/** `priority`: postarea e vizibilă imediat la încărcare, deci prima poză nu se amână (LCP). */
const loadingProps = (priority: boolean) =>
  priority ? ({ loading: 'eager', fetchPriority: 'high' } as const) : ({ loading: 'lazy' } as const)

function ImageGrid({
  images,
  more,
  onOpen,
  priority,
}: {
  images: FeedMedia[]
  more?: number
  onOpen: (i: number) => void
  priority: boolean
}) {
  return (
    <div className="grid grid-cols-6 gap-1 overflow-hidden rounded-2xl">
      {images.map((m, i) => (
        <button
          key={m.src}
          type="button"
          onClick={() => onOpen(i)}
          aria-label={`Mărește: ${m.alt}`}
          className={`group relative overflow-hidden bg-night-600 ${tileClass(images.length, i)}`}
        >
          <img
            src={m.src}
            alt=""
            width={m.width}
            height={m.height}
            {...loadingProps(priority && i === 0)}
            decoding="async"
            className={`w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105 ${
              images.length === 1 ? 'h-auto max-h-[640px]' : 'h-full'
            }`}
          />
          {more && i === images.length - 1 && (
            <span aria-hidden className="absolute inset-0 flex items-center justify-center bg-night/60 font-display text-3xl font-semibold">
              +{more}
            </span>
          )}
        </button>
      ))}
    </div>
  )
}

function VideoTile({ media, href, priority }: { media: FeedMedia; href: string; priority: boolean }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${feedPage.videoCta}: ${media.alt}`}
      className="group relative flex justify-center overflow-hidden rounded-2xl bg-night"
    >
      <img
        src={media.src}
        alt=""
        width={media.width}
        height={media.height}
        {...loadingProps(priority)}
        decoding="async"
        className="h-[min(70vh,560px)] w-auto object-cover"
      />
      <span aria-hidden className="absolute inset-0 flex items-center justify-center">
        <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-night/70 ring-2 ring-white/70 transition-transform duration-200 ease-out group-hover:scale-110 group-active:scale-95">
          <Play className="ml-1 h-7 w-7 fill-white text-white" />
        </span>
      </span>
      <span
        aria-hidden
        className="absolute bottom-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-night/80 px-3 py-1.5 text-sm"
      >
        <FacebookIcon className="h-4 w-4" />
        {feedPage.videoCta}
      </span>
    </a>
  )
}

type FeedPostCardProps = { post: FeedPost; onOpenImage: (post: FeedPost, index: number) => void; priority?: boolean }

export default function FeedPostCard({ post, onOpenImage, priority = false }: FeedPostCardProps) {
  const titleId = useId()
  const [expanded, setExpanded] = useState(false)
  const isLong = post.text.length > LONG_TEXT
  const images = post.media.filter((m) => m.type === 'image')
  const video = post.media.find((m) => m.type === 'video')
  const href = post.url ?? feedPage.facebookUrl

  return (
    <article aria-labelledby={titleId} className="rounded-3xl border border-white/10 bg-night-700/60 p-4 md:p-6">
      <header className="mb-4 flex items-center gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-night-600 ring-1 ring-lilac/40">
          <RobotMascot className="h-8 w-auto" />
        </span>
        <div className="min-w-0">
          <h2 id={titleId} className="font-display text-base font-semibold">
            InventicaLab
            {post.place && (
              <span className="font-sans font-normal text-white/70">
                {' '}
                <MapPin className="mb-0.5 inline h-4 w-4 text-lilac" aria-hidden /> la {post.place}
              </span>
            )}
          </h2>
          <p className="mt-0.5 flex flex-wrap items-center gap-x-2 text-sm text-white/60">
            <Pending value={post.date} />
            <span aria-hidden>·</span>
            <span className="text-aqua">{post.category}</span>
          </p>
        </div>
      </header>

      {post.text && (
        <div className="mb-4">
          <p className={`whitespace-pre-line text-white/85 ${isLong && !expanded ? 'line-clamp-5' : ''}`}>
            <PostText text={post.text} />
          </p>
          {isLong && (
            <button
              type="button"
              aria-expanded={expanded}
              onClick={() => setExpanded((v) => !v)}
              className="mt-1 rounded font-display font-semibold text-lilac hover:text-white"
            >
              {expanded ? 'Arată mai puțin' : 'Vezi mai mult'}
            </button>
          )}
        </div>
      )}

      {images.length > 0 && <ImageGrid images={images} more={post.moreOnFacebook} onOpen={(i) => onOpenImage(post, i)} priority={priority} />}
      {video && <VideoTile media={video} href={href} priority={priority && images.length === 0} />}

      <footer className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 text-sm">
        {post.moreOnFacebook ? <span className="text-white/60">{feedPage.moreCta(post.moreOnFacebook)}</span> : <span />}
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded font-display font-semibold text-white/75 hover:text-white"
        >
          Vezi pe Facebook
          <ExternalLink className="h-4 w-4" aria-hidden />
        </a>
      </footer>
    </article>
  )
}
