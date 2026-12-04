import ErrorBoundary from "@/components/common/ErrorBoundary";
import ShaktiCarbonZincBatteries from "@/components/SubPages/Battery/SubSubPages/ShaktiCarbonZincBatteries/ShaktiCarbonZincBatteries";
import { getBatteryProducts, getShaktiCarbonZincBatteriesPage } from "@/lib/api/api.service";
import { getSeoSettings } from "@/lib/api/api.service";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {

  const { data } = await getSeoSettings({ slug: 'products/batteries/shakti-carbon-zinc-batteries/' });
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
  const { data } = await getShaktiCarbonZincBatteriesPage();
  const query = new URLSearchParams();
  query.append("page", "1");
  query.append("limit", "9");
  query.append("productSubCategory", `${data?.filters?.productSubCategory?.id}`);
  const productsResponse = await getBatteryProducts({ params: query.toString() });
  return (
    <div className="flex flex-col w-full">
      <ErrorBoundary>
        <ShaktiCarbonZincBatteries bannerDetails={data?.bannerDetails} campaign={data?.campaign} categoryHeadingOne={data?.categoryHeadingOne} faqSection={data?.faqSection} newLaunches={data?.newLaunches} filters={data?.filters} productList={productsResponse.data} />
      </ErrorBoundary>
    </div>
  );
}
