import MosquitoRacquetLiquidVaporiser from '@/components/MosquitoRacquetLiquidVaporiser/MosquitoRacquetLiquidVaporiser'
import { getMosquitoRacquetLiquidVaporiserPage, getSeoSettings } from '@/lib/api/api.service';
import ErrorBoundary from '@/components/common/ErrorBoundary';

import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const { data } = await getSeoSettings({ slug: `products/mosquito-racquets-and-liquid-vaporiser/` });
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
  const { data } = await getMosquitoRacquetLiquidVaporiserPage();
  return (
    <ErrorBoundary>
      <div className="flex flex-col w-full">
        <MosquitoRacquetLiquidVaporiser
          bannerDetails={data?.hero}
          favoriteSnack={data?.favoriteSnack}
          categoryType={data?.categoryType}
          reason={data?.reason}
          newLaunches={data?.newLaunches}
          warrentyFormSection={data?.warrentyFormSection}
          categoryHeadingOne={data?.categoryHeadingOne}
        />
      </div >
    </ErrorBoundary>
  )
}

