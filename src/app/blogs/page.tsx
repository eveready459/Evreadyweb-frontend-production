// 'use client'
import Blog from "@/components/blogs/Blog";
import ErrorBoundary from "@/components/common/ErrorBoundary";
import { getBlogsPage } from "@/lib/api/api.service";
import { getSeoSettings } from "@/lib/api/api.service";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const { data } = await getSeoSettings({ slug: `blogs/` });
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
  const { data } = await getBlogsPage();
  return (
    <div className="flex flex-col w-full">
      <ErrorBoundary>
        <Blog sliderData={data} />
      </ErrorBoundary>
    </div>
  );
}
