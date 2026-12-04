import ErrorBoundary from '@/components/common/ErrorBoundary';
import LightingSubSubPages from '@/components/SubPages/Lighting/LightingSubSubPages/LightingSubSubPages';
import {  getLightingProducts, getProfessionalIndoorArchitecturalLightingPage } from "@/lib/api/api.service";
import { getSeoSettings } from "@/lib/api/api.service";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const { data } = await getSeoSettings({ slug: `products/lighting/professional-lighting/indoor-architectural/` });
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
  const { data } = await getProfessionalIndoorArchitecturalLightingPage();
  const query = new URLSearchParams();
  query.append("page", "1");
  query.append("limit", "9");
  query.append("category", data.filters.productCategory.id);
  query.append("subCategory", data?.filters.productSubCategory.id)
  const productsResponse = await getLightingProducts({ params: query.toString() });
  return (
    <div className="flex flex-col w-full">
      <ErrorBoundary>
        <LightingSubSubPages bannerDetails={data?.bannerDetails} types={data?.batteryTypes} categoryHeadingOne={data?.categoryHeadingOne} newLaunches={data.newLaunches} campaign={data?.campaign} faqSection={data?.faqSection} filters={data?.filters} productList={productsResponse.data}/>
      </ErrorBoundary>
    </div>
  );
}
