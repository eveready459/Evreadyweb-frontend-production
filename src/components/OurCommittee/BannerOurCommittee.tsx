import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import Breadcrumbs from '../common/Breadcrumbs'

type BannerSection = {
    data: {
        desktopImage: {
            alt: string,
            url: string
        },
        mobileImage: {
            alt: string,
            url: string
        }
    }
}

export default function BannerOurCommittee({ data }: BannerSection) {
    return (
        <section className="relative w-full h-full">
            <div className="absolute top-0 left-0 z-[99] px-12 py-3 flex gap-1 text-[12px] font-light text-[#FFF] italic max-md:px-5">
                <Breadcrumbs />
            </div>
            <div className="text-[#C2C2C2] w-full relative z-10">
                <div className="relative w-full">
                    {
                        data?.desktopImage?.url &&
                        <Image
                            src={data?.desktopImage?.url}
                            alt={data?.desktopImage?.alt}
                            priority
                            width={1600}
                            height={400}
                            quality={100}
                            className="object-cover max-md:hidden w-full h-auto"
                        />
                    }
                    {
                        data?.mobileImage?.url &&
                        <Image
                            src={data?.mobileImage?.url}
                            alt={data?.mobileImage?.alt}
                            priority
                            width={402}
                            height={600}
                            className="object-cover max-md:block hidden w-full h-auto"
                            quality={100}
                        />
                    }
                </div>
            </div>
        </section>
    )
}
