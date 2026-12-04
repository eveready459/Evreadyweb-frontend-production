import ErrorBoundary from "@/components/common/ErrorBoundary";
import LifeAtEvereadyComponent from "@/components/LifeAtEverready";
import { getLifeAtEvereadyPage } from "@/lib/api/api.service";
import { getSeoSettings } from "@/lib/api/api.service";
import type { Metadata } from "next";
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {

    const { data } = await getSeoSettings({ slug: 'talent/life-at-eveready/' });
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
    const { data } = await getLifeAtEvereadyPage();
    return (
        <div className="flex flex-col w-full">
            <ErrorBoundary>
                <LifeAtEvereadyComponent heroSection={data?.heroSection} joyAtWorkSection={data?.joyAtWorkSection} testimonials={data?.testimonials} employmentValuesSection={data?.employmentValuesSection} diversity={data?.diversity} recognition={data?.recognition} awards={data?.awards} />
            </ErrorBoundary>
        </div>
    )
}
