import { MetadataRoute } from 'next'

const BASE_URL = process.env.WEBSITE_URL!

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    'sustainability',
    'sustainability/project-durga',
    'sustainability/project-go-green',
    'sustainability/project-saksham',
    'sustainability/project-sushasthya',
  ]

  return pages.map((path) => ({
    url: `${BASE_URL}${path}`,
    lastModified: new Date(),
  }))
}