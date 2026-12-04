import ErrorBoundary from '@/components/common/ErrorBoundary';
import Flashlight from '@/components/FlashlightContent/Flashlight';
import { getFlashlightPage, getFlashlightProducts, getSeoSettings } from '@/lib/api/api.service';
import { Metadata } from 'next';
export const dynamic = 'force-dynamic'


export async function generateMetadata(): Promise<Metadata> {

  const { data } = await getSeoSettings({ slug: 'products/flashlight/' });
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
  const { data } = await getFlashlightPage();
  const query = new URLSearchParams();
  query.append("page", "1");
  query.append("limit", "9");
  const productsResponse = await getFlashlightProducts({ params: query.toString() });
  return (
    <div className="flex flex-col w-full">
      <ErrorBoundary>
        <Flashlight campaign={data?.campaign} newLaunches={data?.newLaunches} reason={data?.reason} brand={data?.brand} hero={data?.hero} faqSection={data?.faqSection} categoryType={data?.categoryType} filters={data?.filters} productlist={productsResponse.data} />
      </ErrorBoundary>
    </div>
  )
}
