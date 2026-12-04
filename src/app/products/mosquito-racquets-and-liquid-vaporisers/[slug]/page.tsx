import ProductDetailsPage from '@/components/ProductDetailsPage/ProductDetailsPage';
import { getMosquitoRacquetLiquidVaporiserProductsDetails } from '@/lib/api/api.service';
import { redirect } from 'next/navigation';
import { getSeoSettings } from "@/lib/api/api.service";
import type { Metadata, ResolvingMetadata } from "next";

type Props = {
  params: Promise<{ slug: string }>
}
export async function generateMetadata({ params }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {

  const { slug } = await params

  const { data } = await getSeoSettings({ slug: `products/mosquito-racquets-and-liquid-vaporiser/${slug}/` });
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

export default async function page({ params }:
  {
    params: Promise<{ slug: string }>
  }
) {
  const { slug } = await params
  const query = new URLSearchParams();
  query.append("slug", slug);
  const productsResponse = await getMosquitoRacquetLiquidVaporiserProductsDetails({ params: query.toString() });
    if (!productsResponse?.status) {
      redirect("/not-found")
    }
  
  return (
    <div className="flex flex-col w-full">
      <ProductDetailsPage data={productsResponse?.data} />
    </div>
  )
}