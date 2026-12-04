import ErrorBoundary from '@/components/common/ErrorBoundary';
import AppliancesAccessoriesSubPages from '@/components/SubPages/AppliancesAccessoriesSubPages/AppliancesAccessoriesSubPages';
import { getApplianceEmergenceRangeSubPage, getAppliancesAccessoriesProducts } from "@/lib/api/api.service";
import { getSeoSettings } from "@/lib/api/api.service";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const { data } = await getSeoSettings({ slug: `products/appliances-and-accessories/emergency-range/` });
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
  const { data } = await getApplianceEmergenceRangeSubPage();
  const query = new URLSearchParams();
  query.append("page", "1");
  query.append("limit", "9");
  query.append("category", data?.filters?.productCategory?.id);
  query.append("subCategory", data?.filters?.productSubCategory?.id)
  const productsResponse = await getAppliancesAccessoriesProducts({ params: query.toString() });
  return (
    <div className="flex flex-col w-full">
      <ErrorBoundary>
        <AppliancesAccessoriesSubPages bannerDetails={data?.bannerDetails} categoryHeadingOne={data?.categoryHeadingOne} newLaunches={data.newLaunches} filters={data?.filters} productList={productsResponse.data} />
      </ErrorBoundary>
    </div>
  );
}
