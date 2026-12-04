import { NextResponse } from 'next/server'

const BASE_URL = process.env.WEBSITE_URL || 'https://cms.eveready.in'
const API = process.env.API_ENDPOINT || "https://www.eveready.in"

export async function GET() {
  // ✅ Static pages
  const pages = [
    '/products/batteries/',
    '/products/batteries/carbon-zinc-batteries',
    '/products/batteries/coin-batteries',
    '/products/batteries/lithium-batteries',
    '/products/batteries/powercell-carbon-zinc-batteries',
    '/products/batteries/rechargeable-batteries',
    '/products/batteries/shakti-carbon-zinc-batteries',
    '/products/batteries/uniross-rechargeable-alkaline-batteries',
    '/products/batteries/ultima-alkaline-batteries-3d',
    '/products/batteries/ultima-alkaline-batteries',
    '/products/batteries/ultima-alkaline-batteries/eveready-ultima-alkaline-batteries',
    '/products/batteries/ultima-alkaline-batteries/eveready-ultima-pro-alkaline-batteries',
  ]

  // ✅ Fetch products (replace with your actual API)
  let productUrls: string[] = []

  try {
    const res = await fetch(`${API}/battery-products/filter?limit=0`, {
      cache: 'no-store', // always fresh
    })

    const data = await res.json()

    // 👉 adjust based on your API response structure
    productUrls = data?.data?.docs?.map(
      (product: any) => `/products/batteries/${product.slug}`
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