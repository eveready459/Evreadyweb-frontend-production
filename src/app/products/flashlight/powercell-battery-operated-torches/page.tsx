import FlashlightSubPages from '@/components/SubPages/FlashlightSubPages/FlashlightSubPages';
import { getFlashlightProducts, getPowerCellBatteryOperatedTorchesPage } from '@/lib/api/api.service';
import { getSeoSettings } from "@/lib/api/api.service";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {

  const { data } = await getSeoSettings({ slug: `products/flashlight/powercell-battery-operated-torches/` });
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
  const { data } = await getPowerCellBatteryOperatedTorchesPage();
  const query = new URLSearchParams();
  query.append("page", "1");
  query.append("limit", "9");
  query.append("chargingType", data?.filters?.productChargingType?.id);
  const brands  = data?.filters?.productBrand.map((item:any)=> item?.id)  
  query.append("brand", brands.join(","));
  const productsResponse = await getFlashlightProducts({ params: query.toString() });  
  return (
    <div className="flex flex-col w-full">
      <FlashlightSubPages bannerDetails={data?.bannerDetails} subHero={data?.subHero} usage={data?.usage} categoryHeadingOne={data?.categoryHeadingOne} faqSection={data?.faqSection} filters={data?.filters} productlist={productsResponse.data} />
    </div>
  )
}

