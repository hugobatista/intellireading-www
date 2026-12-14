export const SITE_URL = 'https://www.intellireading.com'
export const SOCIAL_IMAGE = `${SITE_URL}/img/intellireading-social.png`

export function pageHead({ title, description, path = '/', type = 'website', schema = null }) {
  const url = path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`

  const meta = [
    { name: 'description', content: description },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    { property: 'og:type', content: type },
    { property: 'og:url', content: url },
    { property: 'og:image', content: SOCIAL_IMAGE },
    { property: 'og:image:alt', content: 'Intellireading — speed reading with visual guides' },
    { property: 'og:site_name', content: 'Intellireading' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: title },
    { name: 'twitter:description', content: description },
    { name: 'twitter:image', content: SOCIAL_IMAGE },
  ]

  const link = [{ rel: 'canonical', href: url }]
  const script = schema
    ? [{ type: 'application/ld+json', innerHTML: JSON.stringify(schema) }]
    : []

  return { title, meta, link, script }
}
