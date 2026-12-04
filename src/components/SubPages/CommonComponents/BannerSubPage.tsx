import Breadcrumbs from '@/components/common/Breadcrumbs'
import Image from 'next/image'
import React from 'react'

export default function BannerSubPage({ bannerDetails }: any) {
    return (
        <section className="relative w-full h-full">
            <div className="absolute top-0 left-0 z-[99] px-12 py-3 flex gap-1 text-[12px] font-light text-[#FFF] italic max-md:px-[20px]">
                <Breadcrumbs />
            </div>
            <div className="text-[#C2C2C2] w-full relative z-10">
                <div className="relative w-full">
                    {bannerDetails?.desktop?.url &&
                        <img src={bannerDetails?.desktop?.url} alt={bannerDetails?.desktop?.alt} className="object-cover w-full max-sm:hidden block" />
                        // <Image
                        //     src={bannerDetails?.desktop?.url}
                        //     alt={bannerDetails?.desktop?.alt}
                        //     priority
                        //     fill
                        //     className="object-cover max-md:hidden block"
                        //     quality={100}
                        // />
                    }
                    {bannerDetails?.mobile?.url &&
                        <img src={bannerDetails?.mobile?.url} alt={bannerDetails?.mobile?.alt} className="object-cover w-full max-sm:block hidden" />
                        // <Image
                        //     src={bannerDetails?.mobile?.url}
                        //     alt={bannerDetails?.mobile?.alt}
                        //     priority
                        //     fill
                        //     className="object-cover max-md:block hidden"
                        //     quality={100}
                        // />
                    }
                </div>
            </div>
        </section>
    )
}
