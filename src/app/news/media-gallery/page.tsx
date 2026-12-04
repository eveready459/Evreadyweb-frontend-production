import React from 'react'
import MediaGalleryHero from '@/components/MediaGallery/MediaGalleryHero'
import MediaGalleryQueries from '@/components/MediaGallery/MediaGalleryQueries'
import OurEventSection from '@/components/MediaGallery/OurEventSection'
import PartnersMeetsSection from '@/components/MediaGallery/PartnersMeetsSection'
import ProductClusters from '@/components/MediaGallery/ProductClusters'
import { getMediaGalleryPage } from '@/lib/api/api.service'
export const dynamic = "force-dynamic";
import { getSeoSettings } from "@/lib/api/api.service";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {

  const { data } = await getSeoSettings({ slug: 'news/media-gallery/' });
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


export default async function page() {
    const { data } = await getMediaGalleryPage();    
    return (
        <div className="flex flex-col w-full" >
            <MediaGalleryHero data={data?.heroSection} />
            <PartnersMeetsSection data={data?.partnersMeet} />
            <ProductClusters data={data?.clusters} />
            <OurEventSection data={data?.events} />
            <MediaGalleryQueries  data={data?.queries}/>
        </div>
    )
}
