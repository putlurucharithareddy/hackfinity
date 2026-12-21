import type { MetadataRoute } from 'next'

const siteOrigin = 'https://www.hackfinity.infinitycoders-ai.cv'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/dashboard', '/super-admin', '/api', '/login', '/sign-up', '/signup', '/aptitude-test/*/results'],
    },
    sitemap: `${siteOrigin}/sitemap.xml`,
    host: siteOrigin,
  }
}
