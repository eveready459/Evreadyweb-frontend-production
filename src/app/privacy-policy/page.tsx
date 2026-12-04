import { getPrivacyPolicyPage } from '@/lib/api/api.service'
import ErrorBoundary from '@/components/common/ErrorBoundary';
export const dynamic = "force-dynamic";
import { getSeoSettings } from "@/lib/api/api.service";
import type { Metadata } from "next";
import "./style.css"

export async function generateMetadata(): Promise<Metadata> {

    const { data } = await getSeoSettings({ slug: 'presence/' });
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
    const { data } = await getPrivacyPolicyPage();
    return (
        <div className="flex flex-col m-auto w-full py-8 px-14 max-2xl:px-5 max-sm:px-2">
            <ErrorBoundary>
                <div>
                    <h1 className='text-[40px] max-lg:text-[35px] max-md:text-[26px] font-extrabold uppercase italic leading-[94%] tracking-[-4%] text-[#EE1C25] mb-5'>{data?.heading?.headingOne}</h1>
                    <h2 className='text-[40px] max-lg:text-[35px] max-md:text-[26px] font-extrabold uppercase italic leading-[94%] tracking-[-4%] text-[#000] mb-5'>{data?.heading?.headingTwo}</h2>
                </div>
            </ErrorBoundary>
            <ErrorBoundary>
                {
                    data &&
                    <div dangerouslySetInnerHTML={{ __html: data.content }} className='blog_details' />
                }
            </ErrorBoundary>
        </div>
    )
}

