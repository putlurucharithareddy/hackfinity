import type { MetadataRoute } from 'next'
import { getProblemStatements, getPublishedEvents } from '@/lib/data'

const siteOrigin = 'https://www.hackfinity.infinitycoders-ai.cv'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [events, statements] = await Promise.all([getPublishedEvents({}), getProblemStatements({})])
  const staticRoutes = [
    '/',
    '/events',
    '/hackathons',
    '/aptitude-test',
    '/aptitude-test/quantitative',
    '/aptitude-test/logical',
    '/aptitude-test/verbal',
    '/aptitude-test/technical',
    '/aptitude-test/full',
    '/coding-challenges',
    '/about',
    '/faq',
    '/contact',
    '/privacy-policy',
    '/terms',
  ]

  return [
    ...staticRoutes.map((route) => ({ url: `${siteOrigin}${route}`, changeFrequency: 'weekly' as const })),
    ...events.map((event) => ({ url: `${siteOrigin}/events/${event.slug}`, changeFrequency: 'weekly' as const })),
    ...statements.map((statement) => ({
      url: `${siteOrigin}/problem-statements/${encodeURIComponent(statement.code)}`,
      changeFrequency: 'monthly' as const,
    })),
  ]
}
