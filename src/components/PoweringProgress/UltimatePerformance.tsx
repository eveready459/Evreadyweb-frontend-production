'use client';
import Image from 'next/image'
import React from 'react'
import { motion } from 'framer-motion';

export default function UltimatePerformance({ data }: any) {
    return (
        <section className="flex w-full items-center gap-8 px-13 max-md:px-3 py-12 bg-white max-md:flex-wrap overflow-hidden">
            <div className="overflow-hidden w-[calc(45%-32px)] relative aspect-[5/3] max-md:w-full">

                {
                    data?.performanceBgImage?.url &&
                    <Image
                        src={data?.performanceBgImage?.url}
                        alt={data?.performanceBgImage?.alt}
                        fill
                        className="w-full h-full object-cover"
                        quality={100}
                    />
                }
            </div>
            <motion.div
                initial={{ opacity: 0, x: 100 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, ease: "easeOut", delay: 0.5 }}
                viewport={{ once: false, amount: 0.5 }}
                className="flex-1 max-md:w-full">
                <h2 className="text-[70px] max-xl:text-[50px] max-lg:text-[40px] max-md:text-[34px] text-[#EE1C25] font-extrabold leading-[94%] tracking-[-4%] italic text-left uppercase mb-0">
                    {data?.performanceHeading}
                </h2>
                <h3 className="text-[36px] max-xl:text-[32px] max-lg:text-[30px] max-md:text-[26px] text-[#EE1C25] font-light leading-[94%] tracking-[-4%] italic text-left uppercase mb-2">
                    {data?.performanceSubHeadingOne}
                </h3>
                <p className="text-[18px] max-xl:text-[16px] max-lg:text-[14px] text-black font-normal leading-[150%] tracking-[-4%] text-left mb-0">
                {data?.performanceDescription}
                </p>
            </motion.div>
        </section>
    )
}
