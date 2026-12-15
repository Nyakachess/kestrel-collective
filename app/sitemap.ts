import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'

// The site is a static export, so the sitemap is written once at build time.
export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${SITE_URL}/`, changeFrequency: 'weekly', priority: 1 }]
}
