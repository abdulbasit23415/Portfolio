import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: 'https://abdulbasit23415.vercel.app/', changeFrequency: 'monthly' }]
}
