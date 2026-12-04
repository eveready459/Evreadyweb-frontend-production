import { NextResponse } from "next/server";

const BASE_URL = process.env.WEBSITE_URL || "https://www.eveready.in";

export async function GET() {
  const sitemaps = [
    `${BASE_URL}/flashlight-products-sitemap.xml`,
    `${BASE_URL}/batteries-products-sitemap.xml`,
    `${BASE_URL}/lighting-products-sitemap.xml`,
    `${BASE_URL}/appliances-accessories-products-sitemap.xml`,
    `${BASE_URL}/home-electrical-products-sitemap.xml`,
    `${BASE_URL}/mobile-accessories-products-sitemap.xml`,
    `${BASE_URL}/mosquito-racquets-liquid-vaporiser-products-sitemap.xml`,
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
