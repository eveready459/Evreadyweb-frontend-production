import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

export default function BannerBatteryOperatedTorches() {
    return (
        <section className="relative w-full h-full">
            <div className="absolute top-0 left-0 z-[99] px-12 py-3 flex gap-1 text-[12px] font-light text-[#FFF] italic max-md:px-[20px]">
                <Link href="/" className="underline text-[12px] font-light text-[#FFF] italic">Home</Link> &gt;
                <Link href="/" className="underline text-[12px] font-light text-[#FFF] italic">Products</Link> &gt;
                <Link href="/" className="underline text-[12px] font-light text-[#FFF] italic">Torch</Link> &gt;
                <span className='text-[12px] font-light text-[#FFF] italic'>Battery operated Torch</span>
            </div>
            <div className="text-[#C2C2C2] w-full relative z-10">
                <div className="relative w-full BannerBatterySubPage">
                    <Image
                        src={"/images/battery-operated-torches-banner.jpg"}
                        alt="Banner"
                        priority
                        fill
                        className="object-cover"
                        quality={100}
                    />

                </div>
            </div>
        </section>
    )
}
