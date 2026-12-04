import React from 'react'
import ErrorBoundary from '@/components/common/ErrorBoundary'
import PoweringProgress from '@/components/PoweringProgress/PoweringProgress'
import { getPoweringProcesspage } from '@/lib/api/api.service'
export const dynamic = "force-dynamic";
import { getSeoSettings } from "@/lib/api/api.service";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {

  const { data } = await getSeoSettings({ slug: 'about-us/powering-progress/' });
  const seo = data?.docs?.[0];

  return {
    title: seo?.metatitle || "Default",
    description: seo?.metadescription || "Default description",
    keywords: seo?.metakeywords || "default, keywords",
    alternates: {
      canonical: seo?.canonicalURL || `${process.env.WEBSITE_URL}/`
    },
    openGraph: {
      title: seo?.metatitle || "Default",
      description: seo?.metadescription || "Default description",
      url: seo?.canonicalUrl || `${process.env.WEBSITE_URL}/`,
    },
    icons: {
      icon: seo?.favicon?.url
        ? `${process.env.MEDIA_URL}${seo.favicon.url}` : "/favicon.ico",
    }
  };
}

export default async function Page() {
  const { data } = await getPoweringProcesspage()
  return (
    <div className="flex flex-col w-full">
      <ErrorBoundary>
        <PoweringProgress hero={data?.hero} features={data?.features} batteryBrand={data?.batteryBrand} performance={data?.performance} decades={data?.decades} products={data?.products} slider={data?.slider} />
      </ErrorBoundary>
    </div>
  )
}

