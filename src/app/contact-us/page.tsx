import React from 'react'
import ContactUs from '@/components/ContactUs/ContactUs'
import { getContactUsPage } from '@/lib/api/api.service'
import ErrorBoundary from '@/components/common/ErrorBoundary';
export const dynamic = "force-dynamic";
import { getSeoSettings } from "@/lib/api/api.service";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {

  const { data } = await getSeoSettings({ slug: 'contact-us/' });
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
  const { data } = await getContactUsPage();
  return (
    <div className="flex flex-col w-full">
      <ErrorBoundary>
      <ContactUs hero={data?.hero} addressSection={data?.addressSection} feedback={data?.feedback} contact={data?.contact} faqSection={data?.faqSection} />
      </ErrorBoundary>
    </div>
  )
}

