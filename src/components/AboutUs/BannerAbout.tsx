"use client"
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import { useState, useEffect } from 'react';
import Breadcrumbs from '../common/Breadcrumbs';

export default function BannerAbout({ data }: any) {
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth <= 768);
        };

        window.addEventListener('resize', handleResize);
        handleResize();

        return () => window.removeEventListener('resize', handleResize);
    }, []);


    return (
        <section className="relative bg-black w-full h-full">
            <div className="absolute top-0 left-0 z-[99] px-12 py-3 flex gap-1 text-[12px] font-light text-[#FFF] italic max-md:px-[20px]">
                {/* <Link href="/" className="underline text-[12px] font-light text-[#FFF] italic">Home</Link> &gt;
                <span className='text-[12px] font-light text-[#FFF] italic'>{data?.secondaryHeading}</span> */}
                <Breadcrumbs />
            </div>
            <div className="w-full max-w-[1250px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30">
                <div className='w-full relative'>
                    <div className='relative z-10  max-md:pt-[70px] max-lg:max-w-[90%] max-md:max-w-[80%] max-sm:max-w-full max-lg:mx-auto'>
                        <h2 className="max-w-[580px] ml-[16%] max-md:ml-0 text-left max-md:text-center mx-auto text-[80px] max-xl:text-[46px] max-lg:text-[36px] max-md:text-[32px] text-[#d9d9d9] uppercase leading-[78%] tracking-[-4%] font-normal italic">
                            {data?.titleOne} <span className="block pl-25 mt-4">{data?.titleTwo} </span>
                        </h2>
                        <h2 className="text-[96px] text-center max-xl:text-[76px] max-lg:text-[66px] max-md:text-[44px] text-[#EE1C25] uppercase leading-[94%] tracking-[-4%] font-extrabold italic mb-5 mt-1">{data?.primaryHeading}</h2>
                        <h1 className="text-[36px] max-md:text-[28px] max-md:px-4 text-[#D9D9D9] leading-[94%] tracking-[-4%] font-light uppercase italic text-center mb-6">
                            {data?.secondaryHeading}
                        </h1>
                    </div>
                    <div className='absolute -top-35 right-67 max-lg:-top-29 max-lg:right-32 max-md:-top-32 max-sm:right-22 max-sm:-top-20'>
                        <div className='relative'>
                            {
                                (data?.winnerImage?.url || data?.winnerImageMobile?.url) &&
                                <Image
                                    src={isMobile ? data?.winnerImage?.url : data?.winnerImageMobile?.url}
                                    alt={data?.winnerImage?.alt || data?.winnerImageMobile?.alt}
                                    width={404}
                                    height={271}
                                    priority
                                    className='max-xl:max-w-[320px] max-lg:max-w-[270px] max-md:max-w-[260px] max-sm:max-w-[220px]'
                                />
                            }
                        </div>
                    </div>
                    <div className='text-[20px] max-lg:text-[18px] max-md:text-[15px] text-[#FFF] leading-[124%] tracking-[-4%] font-light text-center mb-6 max-2xl:px-10'>
                        <p className='mb-5'>{data?.banner_description}</p>
                    </div>
                </div>
            </div>
            <div className="text-[#C2C2C2] w-full relative z-10">
                <div className="relative w-full h-[630px]">
                    {
                        (data?.backgroundImage?.url || data?.backgroundImageMobile?.url) &&
                        <Image
                            src={isMobile ? data.backgroundImage.url : data.backgroundImageMobile.url}
                            alt={data.backgroundImage.alt}
                            priority
                            fill
                            className="object-cover"
                            quality={100}
                        />

                    }
                </div>
            </div>
            <div className='w-full'>
                {
                    data?.backgroundImageTwo?.url &&
                    <Image
                        src={data?.backgroundImageTwo?.url}
                        alt={data?.backgroundImageTwo?.alt}
                        priority
                        width={1600}
                        height={238}
                        className="object-cover max-md:h-[200px] w-full"
                        quality={100}
                    />
                }
            </div>
        </section>
    )
}
