import { getInvestorPage } from '@/lib/api/api.service';
import ErrorBoundary from '@/components/common/ErrorBoundary';
import Investors from '@/components/InvestorsContent/Investors'
export const dynamic = "force-dynamic";
import { getSeoSettings } from "@/lib/api/api.service";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {

  const { data } = await getSeoSettings({ slug: 'investors/' });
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
  const { data } = await getInvestorPage();
  return (
    <ErrorBoundary>
      <div className="flex flex-col w-full">
        <ErrorBoundary>
          <Investors hero={data?.hero} financialStatus={data?.financialStatus} investorInfo={data?.investorInfo} investorMeet={data?.investorMeet} future={data?.future} investorContact={data?.investorContact} quickLinks={data?.quickLinks} />
        </ErrorBoundary>
      </div>
    </ErrorBoundary>
  )
}
