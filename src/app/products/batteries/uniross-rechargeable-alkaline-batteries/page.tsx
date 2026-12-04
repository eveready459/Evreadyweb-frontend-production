import ErrorBoundary from "@/components/common/ErrorBoundary";
import UnirossRechargeableAlkalineBatteries from "@/components/SubPages/Battery/SubPages/UnirossRechargeableAlkalineBatteries/UnirossRechargeableAlkalineBatteries";
import { getBatteryProducts, getBatteryUnirossPage } from "@/lib/api/api.service";
import { getSeoSettings } from "@/lib/api/api.service";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {

  const { data } = await getSeoSettings({ slug: 'products/batteries/carbon-zinc-batteries/' });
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
  const { data } = await getBatteryUnirossPage();
  const query = new URLSearchParams();
  query.append("page", "1");
  query.append("limit", "9");
  query.append("productSubCategory", `${data?.filters?.productSubCategory?.id}`);
  const productsResponse = await getBatteryProducts({ params: query.toString() });

  return (
    <div className="flex flex-col w-full">
      <ErrorBoundary>
        <UnirossRechargeableAlkalineBatteries bannerDetails={data?.bannerDetails} faqSection={data?.faqSection} newLaunches={data?.newLaunches} filters={data?.filters} productList={productsResponse?.data} categoryHeadingOne={data?.categoryHeadingOne} />
      </ErrorBoundary>
    </div>
  );
}
