import React from 'react'
import EvereadyNetworkHub from '@/components/EvereadyNetworkHub/EvereadyNetworkHub'
import { getPresencePage } from '@/lib/api/api.service'
import ErrorBoundary from '@/components/common/ErrorBoundary';
export const dynamic = "force-dynamic";
import { getSeoSettings } from "@/lib/api/api.service";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {

  const { data } = await getSeoSettings({ slug: 'presence/' });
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
    const { data } = await getPresencePage()
    return (
        <div className="flex flex-col w-full">
            <ErrorBoundary>
                <EvereadyNetworkHub
                    heroSection={data?.heroSection}
                    aboutSection={data?.aboutSection}
                    locations={data?.locations}
                    distributionNetworkSection={data?.distributionNetworkSection}
                />
            </ErrorBoundary>
        </div>
    )
}

