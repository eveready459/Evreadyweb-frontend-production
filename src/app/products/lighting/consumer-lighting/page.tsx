
import ErrorBoundary from '@/components/common/ErrorBoundary';
import ConsumerLighting from '@/components/SubPages/Lighting/ConsumerLighting/ConsumerLighting'
import { getConsumerLightingPage } from '@/lib/api/api.service';
import { getSeoSettings } from "@/lib/api/api.service";
import type { Metadata } from "next";
export const dynamic = 'force-dynamic';


export async function generateMetadata(): Promise<Metadata> {

  const { data } = await getSeoSettings({ slug: `products/lighting/consumer-lighting/` });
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
  const { data } = await getConsumerLightingPage()
  return (
    <div className="flex flex-col w-full">
      <ErrorBoundary>
        <ConsumerLighting bannerDetails={data?.bannerDetails} categoryHeadingOne={data?.categoryHeadingOne} types={data?.types} faqSection={data?.faqSection} />
      </ErrorBoundary>
    </div>
  )
}

