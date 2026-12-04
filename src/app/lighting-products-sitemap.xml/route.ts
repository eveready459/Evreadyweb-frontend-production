import { NextResponse } from 'next/server'

const BASE_URL = process.env.WEBSITE_URL || 'https://cms.eveready.in'
const API = process.env.API_ENDPOINT || "https://www.eveready.in"

export async function GET() {
  // ✅ Static pages
  const pages = [
    '/products/lighting/',
    '/products/lighting/emergency-bulb',
    '/products/lighting/consumer-lighting',
    '/products/lighting/consumer-lighting/architectural-range',
    '/products/lighting/consumer-lighting/batten',
    '/products/lighting/consumer-lighting/decorative',
    '/products/lighting/consumer-lighting/downlights',
    '/products/lighting/consumer-lighting/emergency-range',
    '/products/lighting/consumer-lighting/festive-lights',
    '/products/lighting/consumer-lighting/led-bulb',
    '/products/lighting/consumer-lighting/motion-sensor-range',
    '/products/lighting/consumer-lighting/outdoor',
    '/products/lighting/consumer-lighting/panels',
    '/products/lighting/professional-lighting',
    '/products/lighting/professional-lighting/commercial',
    '/products/lighting/professional-lighting/facade',
    '/products/lighting/professional-lighting/flood',
    '/products/lighting/professional-lighting/indoor-architectural',
    '/products/lighting/professional-lighting/industrial',
    '/products/lighting/professional-lighting/outdoor',
    '/products/lighting/professional-lighting/outdoor-landscape-and-architectural',
  ]

  // ✅ Fetch products (replace with your actual API)
  let productUrls: string[] = []

  try {
    const res = await fetch(`${API}/lighting-products/filter?limit=0`, {
      cache: 'no-store', // always fresh
    })

    const data = await res.json()

    // 👉 adjust based on your API response structure
    productUrls = data?.data?.docs?.map(
      (product: any) => `/products/ligthing/${product.slug}`
    ) || []
  } catch (error) {
    console.error('Error fetching products:', error)
  }

  // ✅ Merge all URLs
  const allUrls = [...pages, ...productUrls]


  const xml = `<?xml version="1.0" encoding="UTF-8"?>
  <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    ${allUrls
      .map(
        (path) => `
      <url>
        <loc>${BASE_URL}${path}</loc>
        <lastmod>${new Date().toISOString()}</lastmod>
        <changefreq>daily</changefreq>
        <priority>0.9</priority>
      </url>`
      )
      .join('')}
  </urlset>`

  return new NextResponse(xml, {
    headers: {
      'Content-Type': 'application/xml',
    },
  })
}