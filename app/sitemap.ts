import { MetadataRoute } from 'next'
 
export default function sitemap(): MetadataRoute.Sitemap {
  // Ganti URL ini nanti dengan domain aslimu (contoh: https://madajabbar.com)
  const baseUrl = 'https://madajabbar.com';

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
  ]
}
