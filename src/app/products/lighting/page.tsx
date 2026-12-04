import ErrorBoundary from "@/components/common/ErrorBoundary";
import Lighting from "@/components/LightingContent/Lighting";
import { getLightingPage, getLightingProducts } from "@/lib/api/api.service";
export const dynamic = 'force-dynamic';
import { getSeoSettings } from "@/lib/api/api.service";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const { data } = await getSeoSettings({ slug: `products/lighting/` });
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

export default async function LightingPage() {
  const { data } = await getLightingPage();  
  const query = new URLSearchParams();
  query.append("page", "1");
  query.append("limit", "9");
  query.append("productTypelist", data.filters.productTypelist.id);

  const productsResponse = await getLightingProducts({ params: query.toString() });
  return (
    <div className="flex flex-col w-full">
      <ErrorBoundary>
        <Lighting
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
