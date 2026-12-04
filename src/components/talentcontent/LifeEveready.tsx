'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from "framer-motion";

type Content = {
    data: any
}


const CustomPrev = ({ onClick }: any) => (
    <button
        onClick={onClick}
        className="w-[49px] h-[49px] absolute -top-20 max-md:top-full right-2 border border-[#818181] flex items-center justify-center text-white cursor-pointer max-md:left-[57%] max-md:translate-x-[-50%] max-lg:top-[-65px]"
    >
        <Image
            src={"/images/arrow_right.svg"}
            alt="arrow_right"
            width={6}
            height={6}
        />
    </button>
);

const CustomNext = ({ onClick }: any) => (
    <button
        onClick={onClick}
        className="w-[49px] h-[49px] absolute -top-20 max-md:top-full right-[57px] border border-[#818181] flex items-center justify-center text-white cursor-pointer max-md:left-[43%] max-md:translate-x-[-50%] max-lg:top-[-65px]"
    >
        <Image
            src={"/images/arrow_left.svg"}
            alt="arrow_left"
            width={6}
            height={6}
        />
    </button>
);


export default function LifeEveready({ data }: Content) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    useEffect(() => {
        if (isModalOpen) {
            document.body.style.overflow = "hidden";
            document.documentElement.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
            document.documentElement.style.overflow = "";
        }
        return () => {
            document.body.style.overflow = "";
            document.documentElement.style.overflow = "";
        };
    }, [isModalOpen]);
    return (
        <section className="w-full px-10 pt-15 pb-10 max-md:px-[0] max-md:py-10 bg-white">
            <div className="text-center mb-6">
                <motion.h2 
                initial={{ opacity: 0, x: -100 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
                viewport={{ once: false, amount: 0.3 }}
                className="text-[50px] font-normal italic uppercase text-[#2E2E2E] leading-[105%] tracking-[-1%] max-xl:text-[40px] max-lg:text-[30px] max-md:text-[26px]">
                    {data?.lifeSectionHeadingOne} <span className="text-[#EE1C25]">{data?.lifeSectionHeadingTwo}</span>
                </motion.h2>
            </div>
            
            {data?.backgroundVideo?.url && data?.videoThumbnail?.url &&
                (
                    <motion.div 
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
                    viewport={{ once: false, amount: 0.3 }}
                    className="relative group cursor-pointer" onClick={() => { setIsModalOpen(true) }}>
                        <Image
                            src={data?.videoThumbnail?.url}
                            alt={data?.videoThumbnail?.alt}
                            width={1280}
                            height={400}
                            className="w-full object-cover min-h-[450px] max-lg:min-h-[400px] max-md:min-h-[300px] max-sm:min-h-[215px]"
                            priority
                        />
                        <div className="absolute inset-0 flex justify-center items-center">
                            <div className="w-[100px] h-[100px] max-xl:w-[80px] max-xl:h-[80px] flex items-center justify-center max-lg:w-[60px] max-lg:h-[60px] transition-all duration-300 hover:scale-110">
                                <Image
                                    src="/images/video_play.png"
                                    alt="Life at Eveready"
                                    width={100}
                                    height={100}
                                    priority
                                />
                            </div>
                        </div>
                        <h3 className="absolute bottom-10 left-0 right-0 text-center text-white text-[56px] max-xl:text-[26px]  max-lg:text-[22px] font-extrabold italic leading-[100%] tracking-[-3%] max-xl:bottom-5">
                            {data?.videoOverlayText}
                        </h3>
                    </motion.div>
                )
            }

            {isModalOpen && (
                <div
                    className="fixed inset-0 z-[9999] bg-[#000000a8] flex items-center justify-center"
                    onClick={() => setIsModalOpen(false)}
                >
                    <div
                        className="relative bg-white text-black w-[75%] max-lg:w-[95%] p-8 max-lg:p-4 max-md:p-2 z-50 border-4 border-[#EE1C25] overflow-hidden aspect-video"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <iframe
                            src={data?.backgroundVideo?.url}
                            title={data?.backgroundVideo?.alt}
                            className="w-full h-full"
                            allow="autoplay; encrypted-media"
                            allowFullScreen
                        ></iframe>
                        <button
                            className="absolute top-0 right-0 bg-[#EE1C25] text-white w-10 max-lg:w-8 h-10 max-lg:h-8 flex items-center justify-center cursor-pointer"
                            onClick={() => setIsModalOpen(false)}
                        >
                            <span className='transition-transform duration-500 rotate-0 hover:-rotate-180'>✕</span>
                        </button>
                    </div>
                </div>
            )}
            <div className="grid md:grid-cols-2 gap-6 mt-6 max-md:px-[20px]">
                {data?.highlightPoints?.map((card: any, idx: number) => (
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
                        viewport={{ once: false, amount: 0.3 }}
                        key={idx}
                        className="relative overflow-hidden group cursor-pointer"
                    >
                        {
                            card?.pointBackgroundImage?.url &&
                            <Image
                                src={card?.pointBackgroundImage?.url}
                                alt={card?.pointBackgroundImage?.alt}
                                width={600}
                                height={400}
                                className="w-full h-[300px] object-cover transform transition-transform duration-500 group-hover:scale-115 max-xl:h-[250px] max-md:h-[190px]"
                                priority
                            />
                        }
                        <div className="absolute inset-0 flex flex-col justify-between py-13 px-10 max-lg:py-8 max-lg:px-8 max-md:gap-4 max-md:py-3 max-md:px-3 max-lg:max-w-[65%] max-lg:pr-0">
                            <div>
                                <motion.h3
                                    initial={{ opacity: 0, x: -80 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
                                    viewport={{ once: false, amount: 0.3 }}
                                    className="text-[30px] font-light leading-[100%] tracking-[-2%] text-[#DFDFDF] italic mb-2 max-xl:text-[22px] max-md:text-[20px]">
                                    {card.pointHeading}
                                </motion.h3>
                                <motion.p 
                                    initial={{ opacity: 0, x: -80 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
                                    viewport={{ once: false, amount: 0.3 }}
                                    className="text-[16px] font-normal leading-[27px] tracking-[0%] text-[#DFDFDF] max-w-[350px] mb-4 max-md:mb-0 max-lg:text-[14px] max-lg:leading-[20px] max-md:text-[12px] max-md:leading-[16px] line-clamp-5">
                                    {card.pointDescription}
                                </motion.p>
                            </div>
                            <Link href={card?.pointButtonLink || "/"} target={card?.pointIsInternalLink ? "_self" : '_blank'} >
                                <motion.span 
                                    initial={{ opacity: 0, x: -80 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
                                    viewport={{ once: false, amount: 0.3 }}
                                className="text-[#EF3E40] font-bold text-[18px] flex items-center gap-6 max-xl:text-[16px] max-md:text-[14px]">
                                    {card?.pointButtonText || 'Explore More'}
                                    <Image
                                        src="/images/arrow_long.svg"
                                        alt="arrow_long"
                                        width={43}
                                        height={10}
                                        className='transition-all duration-300 group-hover:translate-x-6 max-md:w-[30px]'
                                        priority
                                    />
                                </motion.span>
                            </Link>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
