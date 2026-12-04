import ErrorBoundary from "@/components/common/ErrorBoundary";
import GoodknightFlash from "@/components/GoodknightFlash/GoodknightFlash";
import { getSeoSettings } from "@/lib/api/api.service";
import type { Metadata, ResolvingMetadata } from "next";
export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ slug: string }>
}
export async function generateMetadata({ params }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {

  const { slug } = await params;
  const { data } = await getSeoSettings({ slug: `leafletinfo/${slug}/` });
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


export default async function page({ params }: {
  params: Promise<{ slug: string }>
}) {
  return (
    <div className="flex flex-col w-full">
      <ErrorBoundary>
        <GoodknightFlash />
      </ErrorBoundary>
    </div>
  );
}
