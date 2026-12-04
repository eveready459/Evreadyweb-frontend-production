import { NextResponse } from 'next/server'

const BASE_URL = process.env.WEBSITE_URL || "https://www.eveready.in"

export async function GET() {
  const pages = [
    '/about-us',
    '/about-us/board-of-directors',
    '/about-us/eveready-leadership',
    '/about-us/powering-progress',
  ]

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
  <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    ${pages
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