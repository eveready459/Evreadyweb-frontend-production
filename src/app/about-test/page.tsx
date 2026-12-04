import { getAboutDummyPage, getSeoSettings } from "@/lib/api/api.service";
import ErrorBoundary from "@/components/common/ErrorBoundary";
export const dynamic = "force-dynamic";
import type { Metadata } from "next";
import Image from "next/image";

export async function generateMetadata(): Promise<Metadata> {
  const { data } = await getSeoSettings({ slug: "about-test/" });
  const seo = data?.docs?.[0];

  return {
    title: seo?.metatitle || "Default",
    description: seo?.metadescription || "Default description",
    keywords: seo?.metakeywords || "default, keywords",
    alternates: {
      canonical: seo?.canonicalURL || `${process.env.WEBSITE_URL}/`,
    },
    openGraph: {
      title: seo?.metatitle || "Default",
      description: seo?.metadescription || "Default description",
      url: seo?.canonicalUrl || `${process.env.WEBSITE_URL}/`,
    },
    icons: {
      icon: seo?.favicon?.url
        ? `${process.env.MEDIA_URL}${seo.favicon.url}`
        : "/favicon.ico",
    },
  };
}

export default async function page() {
  const { data: item } = await getAboutDummyPage();

  return (
    <ErrorBoundary>
      <div className="flex flex-col w-full py-8 px-14 max-2xl:px-5 max-sm:px-2">
        <h1 className="text-[40px] max-lg:text-[35px] max-md:text-[26px] font-extrabold uppercase italic leading-[94%] tracking-[-4%] text-[#EE1C25] mb-5">
          {item?.title}
        </h1>
        <h3 className="text-[26px]">{item?.["sub-heading"]}</h3>
        <p className="text-base text-[#000]">{item?.description}</p>
        {item?.bannerImage?.url && (
          <Image
            src={item.bannerImage.url}
            alt={item.bannerImage.alt || item.title || ""}
            width={item.bannerImage.width || 1080}
            height={item.bannerImage.height || 810}
            className="mt-5 w-full h-auto"
          />
        )}
      </div>
    </ErrorBoundary>
  );
}
