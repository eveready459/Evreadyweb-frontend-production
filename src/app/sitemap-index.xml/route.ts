import { NextResponse } from "next/server";

const BASE_URL = process.env.WEBSITE_URL || "https://www.eveready.in";

export async function GET() {
  const sitemaps = [
    `${BASE_URL}/home-sitemap.xml`,
    `${BASE_URL}/about-sitemap.xml`,
    `${BASE_URL}/products-sitemap.xml`,
    `${BASE_URL}/blogs-sitemap.xml`,
    `${BASE_URL}/contact-sitemap.xml`,
    `${BASE_URL}/news-sitemap.xml`,
    `${BASE_URL}/investors-sitemap.xml`,
    `${BASE_URL}/innovation-sitemap.xml`,
    `${BASE_URL}/presence-sitemap.xml`,
    `${BASE_URL}/sustainability-sitemap.xml`,
    `${BASE_URL}/talent-sitemap.xml`,
    `${BASE_URL}/leafletinfo-sitemap.xml`,
    `${BASE_URL}/privacy-sitemap.xml`,
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
  <sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    ${sitemaps
      .map(
        (url) => `
      <sitemap>
        <loc>${url}</loc>
        <lastmod>${new Date().toISOString()}</lastmod>
      </sitemap>`,
      )
      .join("")}
  </sitemapindex>`;

  return new NextResponse(xml, {
    headers: {
      "Content-Type": "application/xml",
    },
  });
}
