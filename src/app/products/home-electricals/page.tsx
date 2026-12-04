import ErrorBoundary from "@/components/common/ErrorBoundary";
import HomeElectricals from "@/components/HomeElectricalsContent/HomeElectricals";
import { getHomeElectricalPage, getHomeElectricalProducts } from "@/lib/api/api.service";
export const dynamic = 'force-dynamic';
import { getSeoSettings } from "@/lib/api/api.service";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {

  const { data } = await getSeoSettings({ slug: `products/home-electricals/` });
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
  const { data } = await getHomeElectricalPage();
  const query = new URLSearchParams();
  query.append("page", "1");
  query.append("limit", "9");
  const productsResponse = await getHomeElectricalProducts({ params: query.toString() });
  return (
    <div className="flex flex-col w-full">
      <ErrorBoundary>
        <HomeElectricals
          hero={data?.hero}
          categoryType={data?.categoryType}
          campaign={data?.campaign}
          productList={productsResponse.data}
          filters={data?.filters}
          brand={data?.brand}
          reason={data?.reason}
          newLaunches={data?.newLaunches}
        />
      </ErrorBoundary>
    </div>
  );
}
