import Breadcrumbs from '@/components/common/Breadcrumbs'
import Image from 'next/image'
import React from 'react'

export default function BannerSection({ bannerDetails }: any) {
    return (
        <section className="relative w-full h-full">
            <div className="absolute top-0 left-0 z-[99] px-12 py-3 flex gap-1 text-[12px] font-light text-[#FFF] italic max-md:px-[20px]">
                <Breadcrumbs />
            </div>
            <div className="text-[#C2C2C2] w-full relative z-10">
                <div className="relative w-full">
                    {bannerDetails?.desktop?.url &&
                        <Image
                            src={bannerDetails?.desktop?.url}
                            alt={bannerDetails?.desktop?.alt}
                            priority
                            width={1600}
                            height={500}
                            className="object-cover max-md:hidden block w-full h-auto"
                            quality={100}
                        />
                    }
                    {bannerDetails?.mobile?.url &&
                        <Image
                            src={bannerDetails?.mobile?.url}
                            alt={bannerDetails?.mobile?.alt}
                            priority
                            width={1600}
                            height={500}
                            className="object-cover max-md:block hidden w-full h-auto"
                            quality={100}
                        />
                    }
                </div>
            </div>
        </section>
    )
}
