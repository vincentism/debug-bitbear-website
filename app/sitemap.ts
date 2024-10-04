import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://bitbear.net',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    // {
    //   url: 'https://bitbear.net/app/reports',
    //   lastModified: new Date(),
    //   changeFrequency: 'weekly',
    //   priority: 1,
    // },
    // {
    //   url: 'https://bitbear.net/blog',
    //   lastModified: new Date(),
    //   changeFrequency: 'weekly',
    //   priority: 0.5,
    // },
  ]
}