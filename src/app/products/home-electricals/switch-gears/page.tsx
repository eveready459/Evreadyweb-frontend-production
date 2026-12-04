import ErrorBoundary from "@/components/common/ErrorBoundary";
import HomeElectricalSubPages from "@/components/SubPages/HomeElectricals/HomeElectricalSubPages";
import {  getHomeElectricalProducts, getHomeElectricalSwitchGearSubPage } from "@/lib/api/api.service";
export const dynamic = 'force-dynamic';
import { getSeoSettings } from "@/lib/api/api.service";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {

  const { data } = await getSeoSettings({ slug: `products/home-electricals/switch-gears/` });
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



export default async function HomeElectricalsPage() {
  const { data } = await getHomeElectricalSwitchGearSubPage();
  const query = new URLSearchParams();
  query.append("page", "1");
  query.append("limit", "9");
  query.append("category", data?.filters?.productCategory?.id);
  const productsResponse = await getHomeElectricalProducts({ params: query.toString() });
  return (
    <div className="flex flex-col w-full">
      <ErrorBoundary>
        <HomeElectricalSubPages
          bannerDetails={data?.bannerDetails}
          productList={productsResponse.data}
          filters={data?.filters}
          categoryHeadingOne={data?.categoryHeadingOne}
          newLaunches={data?.newLaunches}
        />
      </ErrorBoundary>
    </div>
  );
}
