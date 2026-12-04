import CapabilitySection from '@/components/Innovation/CapabilitySection'
import CentralLaboratory from '@/components/Innovation/CentralLaboratory'
import DesignDevelopmentSection from '@/components/Innovation/DesignDevelopmentSection'
import EvereadyInnovation from '@/components/Innovation/EvereadyInnovation'
import HeroInnovation from '@/components/Innovation/HeroInnovation'
import { getInnovationPage } from '@/lib/api/api.service'
import ErrorBoundary from '@/components/common/ErrorBoundary'
export const dynamic = "force-dynamic";

import { getSeoSettings } from "@/lib/api/api.service";
import type { Metadata } from "next";
import SoundTrade from '@/components/Innovation/SoundTrade'

export async function generateMetadata(): Promise<Metadata> {

  const { data } = await getSeoSettings({ slug: 'innovation/' });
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
  const { data } = await getInnovationPage();
  return (
    <div className="flex flex-col w-full" >
      <ErrorBoundary>
        <HeroInnovation data={data?.heroBannerSection} />
      </ErrorBoundary>
      <ErrorBoundary>
        <CapabilitySection data={data?.researchSection} />
      </ErrorBoundary>
      <ErrorBoundary>
        <CentralLaboratory data={data?.laboratory} />
      </ErrorBoundary>
      <ErrorBoundary>
        <EvereadyInnovation />
      </ErrorBoundary>
      <SoundTrade data={data?.soundTrade} />
      <ErrorBoundary>
        <DesignDevelopmentSection data={data?.development} />
      </ErrorBoundary>
    </div>
  )
}