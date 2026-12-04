import ErrorBoundary from '@/components/common/ErrorBoundary'
import AwardsSection from '@/components/Manufacturing/AwardsSection'
import LookingAhead from '@/components/Manufacturing/LookingAhead'
import ManufacturingHero from '@/components/Manufacturing/ManufacturingHero'
import ManufacturingSection from '@/components/Manufacturing/ManufacturingSection'
import SafeHealthSection from '@/components/Manufacturing/SafeHealthSection'
import SustainabilitySection from '@/components/Manufacturing/SustainabilitySection'
import SustainabilitySubSection from '@/components/Manufacturing/SustainabilitySubSection'
import { getManufacturingPage } from '@/lib/api/api.service'
import SustainabilityProductSection from '@/components/Manufacturing/SustainabilityProductSection'
export const dynamic = "force-dynamic";
import { getSeoSettings } from "@/lib/api/api.service";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {

  const { data } = await getSeoSettings({ slug: 'innovation/manufacturing/' });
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
    const { data } = await getManufacturingPage();
    return (
        <div className="flex flex-col w-full" >
            <ErrorBoundary>
                <ManufacturingHero data={data?.heroSection} />
            </ErrorBoundary>
            <ErrorBoundary>
                <ManufacturingSection data={data?.manufacturing} />
            </ErrorBoundary>
            <ErrorBoundary>
                <SustainabilitySection data={data?.sustainability} />
            </ErrorBoundary>
            <ErrorBoundary>
                <SustainabilitySubSection data={data?.sustainabilityDetails} />
            </ErrorBoundary>
            <ErrorBoundary>
                <SustainabilityProductSection data={data?.sustainabilityProductDetails} />
            </ErrorBoundary>
            <ErrorBoundary>
                <SafeHealthSection data={data?.safe} />
            </ErrorBoundary>
            <ErrorBoundary>
                <LookingAhead data={data?.lookingAhead} />
            </ErrorBoundary>
            <ErrorBoundary>
                <AwardsSection data={data?.awards} />
            </ErrorBoundary>
        </div >
    )
}

