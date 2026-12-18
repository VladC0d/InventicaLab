import { Helmet } from 'react-helmet-async'
import { site } from '../../content/site'

type SeoProps = {
  title: string
  description?: string
  /** Calea paginii, de ex. "/despre" (pentru canonical și og:url). */
  path: string
  noindex?: boolean
}

export default function Seo({ title, description = site.description, path, noindex }: SeoProps) {
  const fullTitle = path === '/' ? `${site.name}: ${site.tagline}` : `${title} · ${site.name}`
  const url = `${site.url}${path}`
  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      {noindex && <meta name="robots" content="noindex" />}
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="ro_RO" />
      <meta property="og:site_name" content={site.name} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
    </Helmet>
  )
}
