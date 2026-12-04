'use client'
import Image from 'next/image';
import LexicalViewer from "@/components/common/LexicalViewer";import { motion } from "framer-motion";

type Points = {
    value: string;
    text: any;
    video: {
        url: string;
        filename: string;
        alt: string;
    }
}

type Content = {
    data: {
        headingPartOne: string;
        headingPartTwo: string;
        subHeadingPartOne: string;
        subHeadingPartTwo: string;
        description: string;
        sideImage: {
            filename: string;
            url: string;
            alt: string;
        }
        sideImageAnimation: {
            filename: string;
            url: string;
            alt: string;
        }
        stats: Points[]
        disclaimer: string;
    }
}

export default function ShapingFutureContent({ data }: Content) {
    return (
        <div className="bg-black text-white pb-0 pt-10 px-[70px] max-xl:px-[20px] flex max-lg:flex-wrap gap-8 items-center overflow-hidden">
            <div className='w-1/2 max-lg:w-full relative'>
                <div className='relative z-10 max-md:pt-[70px] max-lg:max-w-[60%] max-md:max-w-[80%] max-sm:max-w-full max-lg:mx-auto'>
                    <motion.h2 
                    initial={{ opacity: 0, x: -100 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
                    viewport={{ once: false, amount: 0.3 }}
                    className="text-[56px] max-xl:text-[46px] max-lg:text-[36px] max-md:text-[32px] text-[#d9d9d9] uppercase leading-[98%] tracking-[-3%] font-normal italic">
                        {data?.headingPartOne} <span className="font-extrabold block">{data?.headingPartTwo}</span>
                    </motion.h2>
                    <motion.h3 
                    initial={{ opacity: 0, x: -100 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut", delay: 0.5 }}
                    viewport={{ once: false, amount: 0.5 }}
                    className="text-[96px] max-xl:text-[76px] max-lg:text-[66px] max-md:text-[54px] text-[#EE1C25] uppercase leading-[77%] tracking-[-3%] font-extrabold italic mb-6">{data?.subHeadingPartOne}<span className='block pl-17'>{data?.subHeadingPartTwo}</span></motion.h3>
                    <motion.p 
                    initial={{ opacity: 0, x: -100 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut", delay: 0.5 }}
                    viewport={{ once: false, amount: 0.5 }}
                    className="text-[14px] text-[#D9D9D9] leading-[150%] tracking-[-2%] font-normal pl-17 max-xl:pl-0 pr-20 max-xl:pr-0">
                        {data?.description}
                    </motion.p>
                </div>
                <motion.div 
                    initial={{ opacity: 0, x: 0 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut", delay: 0.5 }}
                    viewport={{ once: false, amount: 0.5 }}
                    className='w-full absolute -top-25 max-xl:-top-5 max-lg:-top-13 max-md:-top-6 -right-50 max-xl:-right-30 max-lg:-right-91 max-md:-right-40 max-sm:-right-25 max-sm:top-5'>
                    <div className='relative'>
                        {
                            data?.sideImage?.filename &&
                            <Image
                                src={data?.sideImage?.url}
                                alt={data?.sideImage?.alt}
                                width={457}
                                height={406}
                                priority
                                className='max-xl:max-w-[400px] max-lg:max-w-[300px] max-md:max-w-[300px] max-sm:max-w-[250px]'
                            />
                        }
                        <span className='absolute -top-10'>
                            {
                                data?.sideImageAnimation?.url &&
                                <Image
                                    src={data?.sideImageAnimation?.url}
                                    alt={data?.sideImageAnimation?.alt}
                                    width={386}
                                    height={362}
                                    priority
                                />
                            }
                        </span>
                    </div>
                </motion.div>
            </div>
            <motion.div 
                initial={{ opacity: 0, x: 100 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, ease: "easeOut", delay: 0.5 }}
                viewport={{ once: false, amount: 0.5 }}
            className="flex flex-col w-1/2 max-lg:w-full max-lg:pt-20 max-md:pt-10 max-sm:pt-3">
                <div className='hide-scrollbar overflow-auto h-[530px] max-lg:h-auto'>
                    {data?.stats.map((stat, idx) => (
                        <div
                            key={idx}
                            className="group relative flex items-center justify-between py-10 max-md:py-7 pl-10 max-sm:pl-3 pr-5  max-sm:pr-3 cursor-pointer overflow-hidden spark_content_row"
                        >
                            <div
                                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                            >
                                <video
                                    src={stat?.video?.url}
                                    autoPlay
                                    muted
                                    loop
                                    playsInline
                                    className="w-full h-full object-cover"
                                />
                            </div>

                            <div className="relative z-10 flex items-center gap-15 max-xl:gap-10 max-md:gap-7 w-full">
                                <span className="text-end min-w-[210px] max-xl:min-w-[171px] max-md:min-w-[120px] max-sm:min-w-[110px] text-[56px] max-xl:text-[46px] max-md:text-[28px] text-[#EE1C25] uppercase leading-[80%] tracking-[-3%] font-extrabold italic">
                                    {stat?.value}
                                </span>
                                <div className="text-[26px] max-xl:text-[22px] max-md:text-[13px] text-[#d9d9d9] uppercase leading-[100%] tracking-[-3%] font-normal italic">
                                    <div>
                                        <LexicalViewer value={stat?.text} />
                                    </div>

                                </div>
                            </div>

                            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        </div>
                    ))}
                </div>
                <span className='text-[14px] text-[#d9d9d9] leading-[150%] tracking-[-2%] font-normal w-full text-right mt-3'>{data?.disclaimer}</span>
            </motion.div>
        </div>
    );
}