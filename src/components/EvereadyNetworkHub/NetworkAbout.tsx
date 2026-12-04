"use client";
import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";

const NetworkAbout = ({ data }: any) => {
    return (
        <section id="network-hub" className="bg-[#D7D7D7] pt-18 pb-34 max-lg:pb-15 px-35 max-2xl:px-20 max-xl:px-10 max-md:px-3 w-full overflow-hidden">
            <div className="w-full flex flex-row gap-12 items-start max-lg:flex-wrap">
                {/* Left Images */}
                <div className="relative flex flex-col items-center">
                    {/* Rectangle image */}
                    <motion.div
                        initial={{ opacity: 0, x: -80 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        viewport={{ once: true }}
                        className="w-[363px] max-sm:w-[230px] h-[586px] max-sm:h-[350px] overflow-hidden shadow-md mb-6 relative"
                    >
                        {data?.rightImage?.url &&
                            <Image
                                src={data?.rightImage?.url}
                                alt={data?.rightImage?.alt}
                                fill
                                className="object-cover w-full h-full"
                            />
                        }
                    </motion.div>

                    {/* Circle image */}
                    <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        whileInView={{ scale: 1, rotate: 0 }}
                        transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
                        viewport={{ once: true }}
                        className="absolute -right-50 max-md:-right-40 max-sm:-right-26 -bottom-15 w-[360px] max-md:w-[260px] h-[360px] max-md:h-[260px] rounded-full overflow-hidden border-11 border-[#D7D7D7] shadow-lg"
                    >
                        {
                            data?.cirlceImage?.url &&
                            <Image
                                src={data?.cirlceImage?.url}
                                alt={data?.cirlceImage?.alt}
                                fill
                                className="object-cover w-full h-full"
                            />
                        }
                    </motion.div>
                </div>

                {/* Right Text */}
                <div className="mt-10 max-lg:mt-14">
                    <motion.h1
                        initial={{ opacity: 0, y: -50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        viewport={{ once: true }}
                        className="text-[70px] max-xl:text-[50px] max-md:text-[34px] text-[#070707] font-light leading-[94%] tracking-[-4%] italic uppercase mb-8 max-md:mb-4"
                    >
                        {data?.headingOne}
                        <motion.span
                            initial={{ opacity: 0, x: 60 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
                            viewport={{ once: true }}
                            className="font-extrabold text-[#EE1C25] inline-block w-full"
                        >
                            {data?.headingTwo}
                        </motion.span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, x: 80 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1, ease: "easeOut", delay: 0.4 }}
                        viewport={{ once: true }}
                        className="text-[20px] max-xl:text-[18px] max-md:text-[16px] text-[#4B4B4B] font-normal leading-[124%] tracking-[-4%] mb-6 max-md:mb-3 pl-39 max-lg:pl-0"
                    >
                        {data?.descriptionOne}
                    </motion.p>

                    <motion.p
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: "easeOut", delay: 0.6 }}
                        viewport={{ once: true }}
                        className="text-[20px] max-xl:text-[18px] max-md:text-[16px] text-[#4B4B4B] font-normal leading-[124%] tracking-[-4%] pl-39 max-lg:pl-0"
                    >
                        {data?.descriptionTwo}
                    </motion.p>
                </div>
            </div>
        </section>
    );
};

export default NetworkAbout;
