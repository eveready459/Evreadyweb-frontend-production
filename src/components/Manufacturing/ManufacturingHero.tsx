"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Breadcrumbs from "../common/Breadcrumbs";

const ManufacturingHero = ({ data }: any) => {
    return (
        <div className="relative w-full">
            {/* Breadcrumbs */}
            <div className="absolute top-0 left-0 z-[99] px-12 py-3 flex gap-1 text-[12px] font-light text-[#FFF] italic max-md:px-[20px]">
                <Breadcrumbs />
            </div>

            <div className="relative w-full h-[657px] max-lg:h-[550px] max-md:h-[445px] bg-black manufacturBanner">
                <div className="relative z-20 max-w-[1100px] w-full mx-auto pt-30 max-lg:pt-20 text-center">
                    <motion.h5
                        initial={{ opacity: 0, y: -30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="text-[40px] max-md:text-[26px] max-sm:text-[22px] text-[#EE1C25] font-normal leading-[94%] tracking-[-4%] italic uppercase mb-[-5px] max-xl:mb-1"
                    >
                        {data?.headingOne}
                    </motion.h5>

                    <motion.h1
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
                        className="text-[70px] max-xl:text-[50px] max-lg:text-[40px] max-md:text-[34px] text-white font-extrabold leading-[94%] tracking-[-4%] italic uppercase mb-[-5px] max-xl:mb-1"
                    >
                        {data?.headingTwo} <br /><span className="text-[#EE1C25]">{data?.headingThree}</span>
                    </motion.h1>
                </div>

                {/* Background Image */}
                {
                    data?.desktopImage?.url &&
                    <Image
                        src={data?.desktopImage?.url}
                        alt={data?.desktopImage?.alt}
                        fill
                        className="object-cover desktop"
                        quality={100}
                    />
                }
                {
                    data?.mobileImage?.url &&
                    < Image
                        src={data?.mobileImage?.url}
                        alt={data?.mobileImage?.alt}
                        fill
                        className="object-cover hidden mobile"
                        quality={100}
                    />
                }
            </div>
        </div>
    );
};

export default ManufacturingHero;
