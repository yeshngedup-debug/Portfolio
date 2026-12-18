import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/content'

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/projects', '/library', '/collaborations', '/profile', '/contact'].map((path) => ({ url: `${SITE_URL}${path}` }))
}
