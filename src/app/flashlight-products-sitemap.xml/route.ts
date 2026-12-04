import { NextResponse } from 'next/server'

const BASE_URL = process.env.WEBSITE_URL || 'https://cms.eveready.in'
const API = process.env.API_ENDPOINT || "https://www.eveready.in"

export async function GET() {
  // ✅ Static pages
  const pages = [
    '/products/flashlight/',
    '/products/flashlight/battery-operated-torches',
    '/products/flashlight/headlamps',
    '/products/flashlight/powercell-battery-operated-torches',
    '/products/flashlight/rechargeable-lanterns',
    '/products/flashlight/rechargeable-torches',
    '/products/flashlight/siren-torch',
  ]

  // ✅ Fetch products (replace with your actual API)
  let productUrls: string[] = []

  try {
    const res = await fetch(`${API}/flashlight-products/filter?limit=0`, {
      cache: 'no-store', // always fresh
    })

    const data = await res.json()

    // 👉 adjust based on your API response structure
    productUrls = data?.data?.docs?.map(
      (product: any) => `/products/flashlight/${product.slug}`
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