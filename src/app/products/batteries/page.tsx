import React from 'react'
import Batteries from '@/components/batteriescontent/Batteries';
import { getBatteriesPage, getBatteryProducts } from '@/lib/api/api.service';
export const dynamic = 'force-dynamic'
import { getSeoSettings } from "@/lib/api/api.service";
import type { Metadata } from "next";
export async function generateMetadata(): Promise<Metadata> {

  const { data } = await getSeoSettings({ slug: 'products/batteries/' });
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
    const { data } = await getBatteriesPage();
    const query = new URLSearchParams();
    query.append("page", "1");
    query.append("limit", "9");
    const productsResponse = await getBatteryProducts({ params: query.toString() });    
    return (
        <div className="flex flex-col w-full">
            <Batteries hero={data.hero} battery={data.categoryType} brand={data.brand} reasons={data?.reason} newLaunches={data.newLaunches} campaign={data.campaign} categoryHeadingOne={data?.categoryHeadingOne} filters={data?.filters} productlist={productsResponse.data} />
        </div>
    )
}