import AboutUs from '@/components/AboutUs/AboutUs'
import ErrorBoundary from '@/components/common/ErrorBoundary';
import { getAboutuspage } from '@/lib/api/api.service';
export const dynamic = "force-dynamic";
import { getSeoSettings } from "@/lib/api/api.service";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {

    const { data } = await getSeoSettings({ slug: 'about-us/' });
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
    const { data } = await getAboutuspage();

    return (
        <div className="flex flex-col w-full">
            <ErrorBoundary>
                <AboutUs aboutBannerBottom={data.AboutBannerBottom} aboutBannerSection={data.aboutBannerSection} aboutVideoSlider={data.aboutVideoSlider} giveMeRedSection={data?.giveMeRedSection} launchOfTheIconicSection={data.launchOfTheIconicSection} threeDecadesSection={data.threeDecadesSection} />
            </ErrorBoundary>
        </div>
    )
}

