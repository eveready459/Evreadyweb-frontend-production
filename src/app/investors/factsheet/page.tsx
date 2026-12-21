import type { Metadata } from "next";
export const dynamic = "force-dynamic";
import { getSeoSettings } from "@/lib/api/api.service";
import ErrorBoundary from '@/components/common/ErrorBoundary';
import FactSheet from "@/components/StockWatch/FactSheet";

export async function generateMetadata(): Promise<Metadata> {

    const { data } = await getSeoSettings({ slug: 'investors/factsheet/' });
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

export default function page() {
    return (
        <ErrorBoundary>
            <FactSheet />
        </ErrorBoundary>
    )
}

