import AlkalineUltimaBattery3D from "@/components/SubPages/Battery/AlkalineUltimaBattery3D/AlkalineUltimaBattery";
import ErrorBoundary from "@/components/common/ErrorBoundary";
import { getUltimaAlkalinePage } from "@/lib/api/api.service";
import { getSeoSettings } from "@/lib/api/api.service";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {

  const { data } = await getSeoSettings({ slug: 'products/batteries/ultima-alkaline-batteries-3d/' });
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
  const { data } = await getUltimaAlkalinePage();
  return (
    <div className="flex flex-col w-full">
      <ErrorBoundary>
        <AlkalineUltimaBattery3D bannerDetails={data?.bannerDetails} batteryFeatures={data?.batteryFeatures} campaign={data?.campaign} chooseReasons={data?.chooseReasons} batteryUsages={data?.batteryUsages} batteryTypes={data?.batteryTypes} social={data?.social} faqSection={data?.faqSection} newLaunches={data?.newLaunches} />
      </ErrorBoundary>
    </div>
  );
}
