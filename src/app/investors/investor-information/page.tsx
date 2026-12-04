import ErrorBoundary from "@/components/common/ErrorBoundary";
import InvestorInformationComponent from "@/components/InvestorsInformation/InvestorInformationComponent";
import { getInvestorInformationPage } from "@/lib/api/api.service";
export const dynamic = "force-dynamic";
import { getSeoSettings } from "@/lib/api/api.service";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {

  const { data } = await getSeoSettings({ slug: 'investors/investor-information/' });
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
  const { data } = await getInvestorInformationPage();
  return (
    <>
      <ErrorBoundary>
        <div className="flex flex-col w-full">
          <ErrorBoundary>
            <InvestorInformationComponent
              hero={data?.hero}
              corporateGovernance={data?.corporateGovernance}
              creditRating={data?.creditRating}
              dividendUpdates={data?.dividendUpdates}
              events={data?.events}
              investorCommunication={data?.investorCommunication}
              physicalShareholders={data?.physicalShareholders}
              others={data?.others}
              transfer={data?.transfer}
            />
          </ErrorBoundary>
        </div>
      </ErrorBoundary>
    </>
  );
}
