import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { site } from './src/data/site.js'

// Writes the title, SEO and social tags into index.html from site.js
function seo() {
  const canonical = site.url + '/'
  const title = `${site.name} | ${site.role}`
  const meta = (attrs) => ({ tag: 'meta', attrs, injectTo: 'head' })
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: site.name,
    url: canonical,
    image: `${canonical}og.png`,
    jobTitle: site.role,
    description: site.description,
    address: { '@type': 'PostalAddress', addressLocality: 'Kathmandu', addressCountry: 'NP' },
    sameAs: [site.socials.github, site.socials.linkedin],
  }
  return {
    name: 'seo',
    transformIndexHtml: () => [
      { tag: 'title', children: title.replace('&', '&amp;'), injectTo: 'head' },
      meta({ name: 'description', content: site.description }),
      { tag: 'link', attrs: { rel: 'canonical', href: canonical }, injectTo: 'head' },
      meta({ property: 'og:title', content: title }),
      meta({ property: 'og:description', content: site.description }),
      meta({ property: 'og:image', content: `${canonical}og.png` }),
      meta({ property: 'og:url', content: canonical }),
      meta({ property: 'og:type', content: 'website' }),
      meta({ property: 'og:site_name', content: site.name }),
      meta({ name: 'twitter:card', content: 'summary_large_image' }),
      { tag: 'script', attrs: { type: 'application/ld+json' }, children: JSON.stringify(ld), injectTo: 'head' },
    ],
  }
}

// Custom domain served from the root of GitHub Pages, so no `base` is needed.
export default defineConfig({
  plugins: [react(), seo()],
  server: { host: true, port: 4321 },
})
