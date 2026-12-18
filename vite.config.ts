import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { fullTitle, ogImage, pageUrl, pages, type PageMeta, type PagePath } from './src/content/pages'
import { contact, organization, site } from './src/content/site'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/** Etichetele care diferă de la o pagină la alta. `data-rh` le lasă în grija react-helmet-async după încărcare. */
function pageTags(path: PagePath) {
  const title = esc(fullTitle(path))
  const description = esc(pages[path].description)
  const url = pageUrl(path)
  const meta: PageMeta = pages[path]
  const noindex = !meta.sitemap
  return [
    ...(meta.preloadImage ? [`<link rel="preload" as="image" href="${meta.preloadImage}" fetchpriority="high" />`] : []),
    `<title>${title}</title>`,
    `<meta data-rh="true" name="description" content="${description}" />`,
    noindex ? `<meta data-rh="true" name="robots" content="noindex" />` : `<link data-rh="true" rel="canonical" href="${url}" />`,
    `<meta data-rh="true" property="og:title" content="${title}" />`,
    `<meta data-rh="true" property="og:description" content="${description}" />`,
    `<meta data-rh="true" property="og:url" content="${url}" />`,
    `<meta data-rh="true" property="og:image" content="${site.url}${ogImage.path}" />`,
    `<meta data-rh="true" name="twitter:title" content="${title}" />`,
    `<meta data-rh="true" name="twitter:description" content="${description}" />`,
  ]
}

/** Etichetele comune tuturor paginilor, plus datele structurate pentru Google (schema.org). */
function commonTags() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: site.name,
    description: site.description,
    slogan: site.slogan,
    url: site.url,
    logo: `${site.url}/apple-touch-icon.png`,
    image: `${site.url}${ogImage.path}`,
    telephone: contact.phoneHref.replace('tel:', ''),
    email: contact.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: contact.address.street,
      addressLocality: contact.address.city,
      postalCode: contact.address.postalCode,
      addressCountry: 'RO',
    },
    sameAs: [contact.facebook],
    parentOrganization: { '@type': 'NGO', name: `${organization.name} (${organization.fullName})`, taxID: organization.cif },
  }
  return [
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="ro_RO" />`,
    `<meta property="og:site_name" content="${esc(site.name)}" />`,
    `<meta property="og:image:width" content="${ogImage.width}" />`,
    `<meta property="og:image:height" content="${ogImage.height}" />`,
    `<meta property="og:image:alt" content="${esc(ogImage.alt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>`,
  ]
}

const SEO_MARKER = /<!-- seo:[^>]*-->/

/**
 * La build:
 * - pune în index.html titlul, descrierea, Open Graph și datele structurate ale paginii Acasă;
 * - scrie câte o copie HTML pe rută (despre.html, programe.html…), fiecare cu etichetele ei, ca previzualizările
 *   de pe Facebook / WhatsApp (care nu rulează JavaScript) să arate pagina corectă. Vercel le servește prin `cleanUrls`;
 * - generează sitemap.xml, robots.txt și llms.txt din aceleași date.
 */
function seoPages(): Plugin {
  let outDir = 'dist'
  const block = (path: PagePath) => [...pageTags(path), ...commonTags()].join('\n    ')
  return {
    name: 'inventica-seo',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir)
    },
    transformIndexHtml(html) {
      return html.replace(SEO_MARKER, `<!--seo-->\n    ${block('/')}\n    <!--/seo-->`)
    },
    closeBundle() {
      const index = readFileSync(resolve(outDir, 'index.html'), 'utf8')
      const paths = Object.keys(pages) as PagePath[]
      for (const path of paths) {
        if (path === '/') continue
        const html = index.replace(/<!--seo-->[\s\S]*<!--\/seo-->/, `<!--seo-->\n    ${block(path)}\n    <!--/seo-->`)
        writeFileSync(resolve(outDir, `${path.slice(1)}.html`), html)
      }

      const listed = paths.filter((p) => (pages[p] as PageMeta).sitemap)
      const today = new Date().toISOString().slice(0, 10)
      writeFileSync(
        resolve(outDir, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${listed
          .map((p) => `  <url><loc>${pageUrl(p)}</loc><lastmod>${today}</lastmod></url>`)
          .join('\n')}\n</urlset>\n`,
      )
      writeFileSync(resolve(outDir, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`)
      writeFileSync(
        resolve(outDir, 'llms.txt'),
        [
          `# ${site.name}`,
          '',
          `> ${site.description}`,
          '',
          `Adresă: ${contact.address.street}, ${contact.address.city} ${contact.address.postalCode}. Telefon / WhatsApp: ${contact.phoneDisplay}. Email: ${contact.email}.`,
          `Coordonatoare: ${organization.coordinator.title} ${organization.coordinator.name}, ${organization.name}.`,
          '',
          '## Pagini',
          '',
          ...listed.map((p) => `- [${pages[p].title}](${pageUrl(p)}): ${pages[p].description}`),
          '',
        ].join('\n'),
      )
    },
  }
}

export default defineConfig({
  plugins: [react(), seoPages()],
})
