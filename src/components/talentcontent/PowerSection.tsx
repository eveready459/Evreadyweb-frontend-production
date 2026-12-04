"use client";
import Image from 'next/image';
import React from 'react';
import ScrollLink from '../common/ScroolLink';
import { motion } from "framer-motion";

type Content = {
    data: any
}

export default function PowerSection({ data }: Content) {
    return (
        <section className="w-full relative overflow-hidden bg-black text-white py-16 px-10 max-md:px-[20px] max-md:py-10">
            <div className='relative z-10 flex flex-row items-start gap-10 max-lg:flex-col max-md:gap-5'>
                <div className="w-[320px]  max-lg:w-full">
                    <motion.p
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        viewport={{ once: false, amount: 0.3 }}
                        className="text-[#EE1C25] font-light uppercase italic text-[26px] mb-1 leading-[100%] tracking-[-3%]  max-xl:text-[22px] max-lg:text-[20px]"
                    >
                        {data?.headingOne}
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
                        viewport={{ once: false, amount: 0.3 }}
                        className="text-[50px] text-[#C2C2C2] font-normal uppercase italic leading-[100%] tracking-[-3%] max-xl:text-[40px] max-lg:text-[30px] max-md:text-[26px]"
                    >
                        {data?.headingTwo}
                    </motion.h2>
                </div>
                <div className="flex-1">
                    <motion.p
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut", delay: 0.4 }}
                        viewport={{ once: false, amount: 0.3 }}
                        className="text-[18px] font-normal leading-[168%] tracking-[-2%] text-[#DFDFDF] mb-4 max-xl:text-[18px] max-lg:text-[16px] max-md:text-[14px]"
                    >
                        {data?.description}
                    </motion.p>
                    {/* <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut", delay: 0.6 }}
                        viewport={{ once: false, amount: 0.3 }}
                    >
                        <ScrollLink
                            buttonUrl={data?.buttonUrl}
                            buttonText={data?.buttonText}
                            className={'btn_red w-[218px] !font-semibold !px-4 text-center justify-center max-md:!text-[12px] max-md:w-[160px]'}
                        />
                    </motion.div> */}
                </div>
            </div>
            <div className="w-full">
                {
                    data?.backgroundImage?.url &&
                    <Image
                        src={data?.backgroundImage?.url}
                        alt={data?.backgroundImage?.alt}
                        fill
                        className="object-cover !left-0 !right-auto"
                        priority
                    />
                }
            </div>
        </section>
    );
}
