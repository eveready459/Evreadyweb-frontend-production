"use client";
import Image from 'next/image'
import Link from 'next/link'
import React, { useEffect, useState } from 'react'
import LexicalViewer from "@/components/common/LexicalViewer";import { motion, AnimatePresence } from "framer-motion";
import Breadcrumbs from '../common/Breadcrumbs';

type Content = {
    data: {
        heading: any;
        subheading: string;
        video: {
            filename: string;
            url: string;
            alt: string
        }
        overlayImage: {
            filename: string;
            url: string;
            alt: string
        }
        stockValuePrimary: string;
        stockValueSecondary: string;
        animationImage: {
            filename: string;
            url: string;
            alt: string
        }
        backgroundImage: {
            filename: string;
            url: string;
            alt: string
        }
        desktop: {
            url: string,
            alt: string
        }
        mobile: {
            url: string,
            alt: string
        }
    }
}

export default function InvestorsBanner({ data }: Content) {
    const stockNames = ["NSE", "BSE"];
    const stockPrices = ["280.25", "282.25"];

    const [index, setIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % stockNames.length);
        }, 2000);
        return () => clearInterval(interval);
    }, [stockNames.length]);

    return (
        <section className="relative w-full h-full">
            <div className="text-[#C2C2C2] w-full relative z-10 px-[40px] max-md:px-[10px] py-3 min-h-[510px] max-xl:min-h-[400px] max-lg:min-h-[330px] max-md:min-h-[350px] max-sm:min-h-[575px]">
                <div className="text-[12px] font-light text-[#FFF] italic mb-2">
                    {/* <Link href="/" className="underline text-[12px] font-light text-[#FFF] italic ">Home</Link> &gt; <span className='text-[12px] font-light text-[#C2C2C2] italic'>Investors</span> */}
                    <Breadcrumbs />
                </div>
                <div className='pt-25 max-xl:pt-15 max-lg:pt-15 max-md:pt-10 pl-10 max-xl:pl-0 max-xl:max-w-[370px] max-lg:max-w-full relative z-10'>
                    <motion.h1
                        initial={{ opacity: 0, y: 100 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
                        viewport={{ once: false, amount: 0.3 }}
                        className="text-[56px] font-light italic leading-[100%] pb-2 uppercase max-xl:text-[46px] max-lg:text-[36px]">
                        <LexicalViewer value={data?.heading} />
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 100 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut", delay: 0.5 }}
                        viewport={{ once: false, amount: 0.5 }}
                        className='text-[#d9d9d9] font-normal text-[14px] leading-[150%] tracking-[-2%] max-w-[460px]'>
                        {data?.subheading}
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0, y: 100 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut", delay: 0.5 }}
                        viewport={{ once: false, amount: 0.5 }}
                    >
                        {/* <Link href="#" className='btn_red !inline-flex mt-[30px] !font-semibold'>Check Share Chart</Link> */}
                    </motion.div>
                </div>
                <div className="absolute inset-0 w-full h-full overflow-hidden">
                 {data?.desktop?.url &&
                         <img src={data?.desktop?.url} alt={data?.desktop?.alt} className="object-cover w-full h-full max-sm:hidden block" />
                     }
                     {data?.mobile?.url &&
                         <img src={data?.mobile?.url} alt={data?.mobile?.alt} className="object-cover w-full max-sm:block hidden h-full object-bottom" />
                     }
            </div>
            </div>
            

            {/* <div className="absolute top-0 w-full h-[510px] max-lg:h-[630px] overflow-hidden">
                <div className='investor_video_hero h-[510px] max-lg:h-[630px]'>
                    {data?.video?.url && (
                        <video
                            className="w-full object-cover h-[510px] max-lg:h-[630px]"
                            muted
                            playsInline
                            autoPlay
                            loop
                        >
                            <source src={data?.video?.url} type="video/mp4" />
                        </video>
                    )}
                </div>
                {data?.overlayImage?.url && (
                    <Image
                        src={data?.overlayImage?.url}
                        alt={data?.overlayImage?.alt}
                        fill
                        className='opacity-70'
                        priority
                    />
                )}
            </div> */}

            {/* <div className='absolute right-0 bottom-0 z-10 max-w-[50%] max-xl:max-w-[60%] max-lg:max-w-[85%] max-md:max-w-[100%] max-md:left-[20px]'>
                <motion.div
                    initial={{ opacity: 0, y: 0 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut", delay: 0.5 }}
                    viewport={{ once: false, amount: 0.5 }}
                    className='flex gap-2 pl-13 max-2xl:pl-10 max-md:pl-0 items-end'>
                    <div className='text-base font-semibold text-white bg-[#ee1c25] px-[17px] max-sm:px-[14px] py-[11px] max-sm:py-[9px] border-4 max-sm:border-2 border-white overflow-hidden flex items-center justify-center w-[75px] max-sm:w-[64px] h-[54px] max-sm:h-auto'>
                        <AnimatePresence mode="wait">
                            <motion.p
                                key={stockNames[index]}
                                initial={{ y: 30, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                exit={{ y: -30, opacity: 0 }}
                                transition={{ duration: 0.7 }}
                            >
                                {stockNames[index]}
                            </motion.p>
                        </AnimatePresence>
                    </div>

                    <div className='flex gap-2 flex-col justify-center'>
                        <div className='flex gap-2 flex-col'>
                            <span className='text-[#D9D9D9] font-normal italic uppercase text-[27px] max-xl:text-[23px] max-md:text-[21px] leading-[89%] tracking-[-3%]'>
                                {data?.stockValuePrimary}
                            </span>
                            <h6 className='text-[#FFF] font-extrabold italic uppercase text-[70px] max-xl:text-[60px] max-md:text-[55px] leading-[77%] tracking-[-3%] overflow-hidden max-h-[55px] min-w-[271px] max-xl:min-w-[240px] max-sm:min-w-[210px]'>
                                <sup className='font-normal text-[36px] max-md:text-[26px]'>₹</sup>
                                <AnimatePresence mode="wait">
                                    <motion.span
                                        key={stockPrices[index]}
                                        initial={{ y: 40, opacity: 0 }}
                                        animate={{ y: 0, opacity: 1 }}
                                        exit={{ y: -40, opacity: 0 }}
                                        transition={{ duration: 0.7 }}
                                        className='inline-block'
                                    >
                                        {stockPrices[index]}
                                    </motion.span>
                                </AnimatePresence>
                            </h6>
                        </div>
                    </div>

                    <div
                    >
                        {data?.animationImage?.url && (
                            <Image
                                src={data?.animationImage?.url}
                                alt={data?.animationImage?.alt}
                                width={80}
                                height={82}
                                priority
                                className='max-sm:max-w-[27px] h-auto'
                            />
                        )}
                    </div>
                </motion.div>

                {data?.backgroundImage?.url && (
                    <Image
                        src={data?.backgroundImage?.url}
                        alt={data?.backgroundImage?.alt}
                        width={781}
                        height={195}
                        priority
                        quality={100}
                        className='max-md:hidden block'
                    />
                )}
                <Image
                    src="/images/mon-hand-img.png"
                    alt={data?.animationImage?.alt}
                    width={781}
                    height={195}
                    priority
                    quality={100}
                    className='max-md:block hidden w-full h-auto'
                />
            </div> */}
        </section>
        // <section className="relative w-full h-full">
        //     <div className="absolute top-0 left-0 z-20 px-12 py-3 flex gap-1 text-[12px] font-light text-[#FFF] italic max-md:px-[20px]">
        //         <Breadcrumbs />
        //     </div>
        //     <div className="text-[#C2C2C2] w-full relative z-10">
        //         <div className="relative w-full">
        //             {data?.desktop?.url &&
        //                 <img src={data?.desktop?.url} alt={data?.desktop?.alt} className="object-cover w-full max-sm:hidden block" />
        //             }
        //             {data?.mobile?.url &&
        //                 <img src={data?.mobile?.url} alt={data?.mobile?.alt} className="object-cover w-full max-sm:block hidden" />
        //             }
        //         </div>
        //     </div>
        // </section>
    )
}
