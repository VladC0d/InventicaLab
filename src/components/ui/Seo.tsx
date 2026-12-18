import { Helmet } from 'react-helmet-async'
import { site } from '../../content/site'
import { fullTitle, ogImage, pageUrl, pages, type PagePath } from '../../content/pages'

type SeoProps = {
  /** Calea paginii, de ex. "/despre". Titlul și descrierea vin din src/content/pages.ts. */
  path: PagePath
  noindex?: boolean
}

export default function Seo({ path, noindex }: SeoProps) {
  const title = fullTitle(path)
  const { description } = pages[path]
  const url = pageUrl(path)
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      {!noindex && <link rel="canonical" href={url} />}
      {noindex && <meta name="robots" content="noindex" />}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={`${site.url}${ogImage.path}`} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
    </Helmet>
  )
}
