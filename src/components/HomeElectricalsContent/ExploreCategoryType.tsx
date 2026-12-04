'use client';
import React from 'react';
import Slider from 'react-slick';
import Image from 'next/image';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import LexicalViewer from "@/components/common/LexicalViewer";import { motion, Variants } from 'framer-motion';
import Link from 'next/link';

const CustomPrev = ({ onClick }: any) => (
    <button
        onClick={onClick}
        className="w-[49px] h-[49px] absolute -top-22 max-lg:-top-20 max-md:top-full right-[57px] border border-[#818181] flex items-center justify-center text-white cursor-pointer max-md:left-[43%] max-md:translate-x-[-50%]"
    >
        <Image
            src={"/images/arrow_left.svg"}
            alt="arrow_left"
            width={6}
            height={6}
            priority
        />
    </button>
);

const CustomNext = ({ onClick }: any) => (
    <button
        onClick={onClick}
        className="w-[49px] h-[49px] absolute -top-22 max-lg:-top-20 max-md:top-full right-2 border border-[#818181] flex items-center justify-center text-white cursor-pointer max-md:left-[57%] max-md:translate-x-[-50%]"
    >
        <Image
            src={"/images/arrow_right.svg"}
            alt="arrow_right"
            width={6}
            height={6}
            priority
        />
    </button>
);

export default function ExploreCategoryType({ data }: any) {
    const settings = {
        dots: false,
        arrows: true,
        nextArrow: <CustomNext />,
        prevArrow: <CustomPrev />,
        infinite: false,
        speed: 500,
        slidesToShow: 2,
        slidesToScroll: 1,
        responsive: [
            { breakpoint: 1199, settings: { slidesToShow: 2 } },
            { breakpoint: 768, settings: { slidesToShow: 2 } },
            { breakpoint: 767, settings: "unslick" as "unslick" },
        ],
    };

    const fadeUp: Variants = {
        initial: { opacity: 0, y: 20, scale: 0.9 },
        hover: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: { duration: 0.5, ease: 'easeOut' }
        }
    };

    return (
        <section className='bg-white'>
            <div className="pt-[66px] w-full text-center max-md:pt-[40px] max-lg:text-left max-md:text-center max-lg:max-w-[80%] max-lg:pl-2 max-md:pl-3 max-md:px-3 max-md:max-w-full">
                <motion.h1 
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
                    viewport={{ once: false, amount: 0.3 }}
                    className="text-[#ee1c25] text-[44px] max-xl:text-[35px] max-lg:text-[34px] italic font-light leading-[105%] tracking-[-1%] mb-4">
                    {data?.categoryHeading}
                </motion.h1>
            </div>
            <div className="pt-10 pb-5 px-10 max-xl:px-2 max-md:pt-7 max-md:pb-0">
                <Slider {...settings} className='max-md:flex flex-wrap justify-center'>
                    {data?.productsType.map((item: any, index: any) => (
                        <motion.div 
                        key={index}
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut", delay:index>3?0: index * 0.3, }}
                        viewport={{ once: false, amount: 0.1 }}
                        className="px-3 max-md:px-[2px] max-md:py-[2px] max-md:w-1/2">
                            
                                <motion.div
                                    className="relative group overflow-hidden h-[450px] max-md:h-[230px]"
                                    initial="initial"
                                    whileHover="hover"
                                >
                                    <Image
                                        src={`${item?.bgImage?.url}`}
                                        alt={item?.bgImage?.alt}
                                        fill
                                        priority
                                        className="object-cover max-md:!hidden"
                                        quality={100}
                                    />
                                    <Image
                                        src={`${item?.mobileBgImage?.url}`}
                                        alt={item?.mobileBgImage?.alt}
                                        fill
                                        priority
                                        className="object-cover max-md:!block !hidden"
                                    />
                                    <div className='p-8 max-md:p-4'>
                                        <Image
                                            src={`${item?.logoImage?.url}`}
                                            alt={item?.logoImage?.alt}
                                            width={132}
                                            height={72}
                                            priority
                                            className="mb-4 block relative z-10 max-md:w-[70px] max-md:h-auto max-md:mb-2"
                                        />
                                        <h3
                                            className="text-[30px] max-lg:text-[20px] max-md:text-[15px] leading-[100%] tracking-[-2%] text-white italic absolute top-26 left-8 max-md:left-5 max-md:top-15"
                                        >
                                            <LexicalViewer value={item?.categoryTypeName} />
                                        </h3>
                                    </div>

                                    {/* Hover Overlay */}
                                    <div className="absolute h-full w-full p-6 max-xl:p-4 top-0 z-30 max-lg:hidden opacity-0 group-hover:opacity-100 transition duration-500">
                                        <motion.div
                                            className="h-full text-white px-6 py-10 max-xl:px-4 max-xl:py-6 max-md:p-0 bg-white/80 backdrop-blur-md"
                                            initial={{ opacity: 0 }}
                                            whileHover={{ opacity: 1 }}
                                            transition={{ duration: 0.3 }}
                                        >
                                            <div className='flex flex-row gap-4 h-full items-center'>
                                                <div className='w-[60%] flex flex-col justify-between h-full'>
                                                    <div>
                                                        <motion.h3
                                                            variants={fadeUp}
                                                            className="text-[30px] max-2xl:text-[26px] max-xl:text-[24px] leading-[100%] tracking-[-2%] italic mb-4 text-[#ee1c25]"
                                                        >
                                                            <LexicalViewer value={item?.categoryTypeName} />
                                                        </motion.h3>
                                                        <motion.p
                                                            variants={fadeUp}
                                                            className="text-[16px] max-2xl:text-[14px] max-xl:text-[12px] leading-[24px] max-xl:leading-[20px] tracking-[0] font-normal mb-4 text-[#484848] scale-0 group-hover:scale-100"
                                                        >
                                                            {item?.typeDescription}
                                                        </motion.p>
                                                    </div>
                                                    <Link
                                                        href={item.link}
                                                        target={item.linkType ? '_self' : '_blank'}
                                                        className="text-[#ee1c25] transition text-[18px] max-2xl:text-[16px] leading-[100%] tracking-[0] flex items-center gap-3 font-bold w-full text-left"
                                                    >

                                                        {item.button}
                                                        <Image
                                                            src="/images/long-arrow.svg"
                                                            alt="long-arrow"
                                                            width={36}
                                                            height={20}
                                                        />
                                                    </Link>

                                            </div>
                                            <motion.div
                                                variants={fadeUp}
                                                className='w-[40%]'
                                            >
                                                <Image
                                                    src={`${item?.categoryImage?.url}`}
                                                    alt={item?.categoryImage?.alt}
                                                    width={272}
                                                    height={304}
                                                    className="mb-4 mx-auto"
                                                />
                                            </motion.div>
                                        </div>
                                        </motion.div>
                                    </div>
                                    <Link
                                        href={item.link}
                                        target={item.linkType ? '_self' : '_blank'}
                                        className="w-full z-30 absolute inset-0 cursor-pointer text-[0px] hidden max-xl:block"
                                    >

                                        {item.button}
                                    </Link>
                            </motion.div>
                            
                        </motion.div>
                    ))}
                </Slider>
            </div>
        </section>
    );
}
