import type { Metadata } from "next";
import { getLiquidVapouriserPage, getSeoSettings } from '@/lib/api/api.service';
import ErrorBoundary from '@/components/common/ErrorBoundary';
import LiquidVapouriser from '@/components/LiquidVapouriser/LiquidVapouriser';

export async function generateMetadata(): Promise<Metadata> {
  const { data } = await getSeoSettings({ slug: `products/liquid-vaporiser/` });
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
  const { data } = await getLiquidVapouriserPage();
  console.log("my liquid data is",data)
  return (
    <ErrorBoundary>
      <div className="flex flex-col w-full">
        <LiquidVapouriser
          bannerDetails={data?.bannerDetails}
          favoriteSnack={data?.favoriteSnack}
          categoryType={data?.categoryType}
          newLaunches={data?.newLaunches}
          categoryHeadingOne={data?.categoryHeadingOne}
        />
      </div >
    </ErrorBoundary>
  )
}

