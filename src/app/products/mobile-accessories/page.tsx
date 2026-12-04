import ErrorBoundary from '@/components/common/ErrorBoundary';
import MobileAccessories from '@/components/MobileAccessories/MobileAccessories'
import { getMobileAccessoriesPage, getMobileAccessoriesProducts } from '@/lib/api/api.service';
import { getSeoSettings } from "@/lib/api/api.service";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const { data } = await getSeoSettings({ slug: `products/mobile-accessories/` });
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
  const { data } = await getMobileAccessoriesPage();
  const query = new URLSearchParams();
  query.append("page", "1");
  query.append("limit", "9");
  query.append("productTypelist", data.filters.productTypelist.id);

  const productsResponse = await getMobileAccessoriesProducts({ params: query.toString() });
  return (
    <div className="flex flex-col w-full">
      <ErrorBoundary>
        <MobileAccessories hero={data?.hero} categoryType={data?.categoryType} filters={data?.filters} productList={productsResponse.data} warrentyFormSection={data?.warrentyFormSection}
          brand={data?.brand} newLaunches={data?.newLaunches} reason={data?.reason} />
      </ErrorBoundary>
    </div>
  )
}

