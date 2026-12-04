"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Image from 'next/image'
import Link from "next/link";

export default function ProductClusters({ data }: any) {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
    const [showLimit, setShowLimit] = useState<number>(8);

    const handleLoadMore = (e: number) => {
        setShowLimit(e + 8);
    };

    return (
        <section className="relative w-full mx-auto px-13 py-5 max-lg:px-6 max-md:px-5">
            <div className="w-full mb-10">
                <motion.h2
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    viewport={{ once: true }}
                    className="text-[50px] max-lg:text-[40px] text-center max-md:text-[35px] max-sm:text-[26px] text-[#ee1c25] font-light leading-[100%] tracking-[-3%] italic uppercase mb-2"
                >
                    {data?.heading}
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                    viewport={{ once: true }}
                    className="text-[18px] max-lg:text-[16px] text-center max-md:text-[15px] max-sm:text-[14px] text-[#000] font-normal leading-[120%] tracking-[-3%] capitalize"
                >
                    {data?.description}
                </motion.p>
            </div>
            <div className="grid grid-cols-4 max-xl:grid-cols-3 max-lg:grid-cols-2 max-md:grid-cols-2 max-sm:grid-cols-1 gap-4.5">
                {data?.points.slice(0, showLimit).map((img: any, idx: number) => (
                    <motion.div
                        key={idx}
                        className={`relative w-full bg-white flex flex-col justify-center items-center overflow-hidden border border-transparent hover:border-[#d9d9d9] ${idx === 0 ? "border border-[#d9d9d9]" : ""}`}
                        onMouseEnter={() => setHoveredIndex(idx)}
                        onMouseLeave={() => setHoveredIndex(null)}
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        viewport={{ once: true }}
                    >
                        <div className="relative w-full h-[350px] max-md:h-[350px] max-sm:h-[350px] bg-[#cdcdcd]">
                            {
                                img?.image?.url &&
                                <Image
                                    src={img?.image?.url}
                                    alt={img?.image?.alt}
                                    width={1}
  height={1}
  className="w-auto h-[350px] object-cover mx-auto"
  sizes="100vw"
                                    quality={100}
                                />
                            }
                            <div className="px-3 py-3.5 h-[94px] max-md:h-auto w-full absolute bottom-0 z-10 text-black bg-[#f7f7f7] backdrop-blur-[6px]">
                                <h3 className="text-[18px] max-lg:text-[16px] max-sm:text-[14px] font-bold leading-[150%] tracking-[-2%] text-left uppercase">
                                    {img.title}
                                </h3>
                                <p className="text-[16px] max-lg:text-[14px] max-sm:text-[10px] font-normal leading-[150%] tracking-[-2%] text-left mb-1">
                                    {img.desciption}
                                </p>
                            </div>

                        </div>

                        {/* Download footer */}

                        <motion.a
                            href={img?.file?.url}
                            target="_blank"
                            initial={{ y: "100%", opacity: 0 }}
                            animate={{
                                y: hoveredIndex === idx ? "0%" : "100%",
                                opacity: hoveredIndex === idx ? 1 : 0,
                            }}
                            transition={{ duration: 0.4, ease: "easeOut" }}
                            className="absolute z-20 bottom-0 left-0 w-full bg-[#EE1C25B2] backdrop-blur-[6px] text-white text-[18px] max-xl:text-[16px] font-bold leading-[100%] py-9.5 px-7 max-xl:px-4 flex items-center justify-start gap-10 max-lg:hidden"
                        >
                            <span>Download PDF</span>
                            <Image
                                src="/images/long_arrow_white.svg"
                                alt="Arrow"
                                width={43}
                                height={14}
                            />
                        </motion.a>
                        <a
                            href={img?.file?.url}
                            target="_blank"
                            className="w-full z-30 absolute inset-0 cursor-pointer text-[0px] hidden max-xl:block"
                        >

                            &nbsp;
                        </a>
                    </motion.div>
                ))}


            </div>
            {
                showLimit <= data?.points.length &&
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    viewport={{ once: true }}
                    className="flex justify-center mt-8 w-full"
                >
                    <button
                        onClick={() => { handleLoadMore(showLimit) }}
                        className="text-[#EF3E40] text-[18px] leading-[100%] tracking-[0] flex gap-2 items-center cursor-pointer font-bold"
                    >
                        <Image
                            priority
                            src="/images/load_right.svg"
                            alt="load_right"
                            width={30}
                            height={10}
                        />
                        Load More
                        <Image
                            priority
                            src="/images/load_left.svg"
                            alt="load_left"
                            width={30}
                            height={10}
                        />
                    </button>
                </motion.div>
            }
        </section>
    )
}
