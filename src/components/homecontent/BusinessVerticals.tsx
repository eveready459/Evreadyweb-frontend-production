'use client';
import React, { useState, useRef } from 'react';
import Slider from 'react-slick';
import Image from 'next/image';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import LexicalViewer from "@/components/common/LexicalViewer";import { motion, Variants } from 'framer-motion';
import Link from 'next/link';

type Content = {
    business: any;
};

const textVariants: Variants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const bgVariants: Variants = {
    hidden: (direction: 'next' | 'prev') => ({
        opacity: 0,
        x: direction === 'next' ? 80 : -80,
        scale: 1.1,
    }),
    visible: {
        opacity: 1,
        x: 0,
        scale: 1,
        transition: { duration: 1, ease: "easeOut" }
    }
};

export default function BusinessVerticals({ business }: Content) {
    const { sectionTitleLine2, sectionTitleLine1, mediaItems } = business;
    const [currentSlide, setCurrentSlide] = useState(0);
    const [direction, setDirection] = useState<'next' | 'prev'>('next');
    const sliderRef = useRef<any>(null);
    const CustomPrev = ({ onClick }: any) => (
        <button
            onClick={() => {
                setDirection('prev');
                onClick();
            }}
            className="w-[49px] h-[49px] z-10 absolute -bottom-15 left-1 rounded-full border border-white flex items-center justify-center text-white cursor-pointer max-md:left-[45%] max-sm:left-[42%] max-md:translate-x-[-50%]"
        >
            <Image src="/images/arrow_left_white.svg" alt="leftarrow" width={6} height={6} priority />
        </button>
    );

    const CustomNext = ({ onClick }: any) => (
        <button
            onClick={() => {
                setDirection('next');
                onClick();
            }}
            className="w-[49px] h-[49px] z-10 absolute -bottom-15 left-18 rounded-full border border-white flex items-center justify-center text-white cursor-pointer max-md:left-[55%] max-sm:left-[58%] max-md:translate-x-[-50%]"
        >
            <Image src="/images/arrow_right_white.svg" alt="rightarrow" width={6} height={6} priority />
        </button>
    );

    const settings = {
        infinite: true,
        speed: 600,
        slidesToShow: 4,
        slidesToScroll: 1,
        autoplay: false,
        autoplaySpeed: 5000,
        arrows: true,
        dots: false,
        nextArrow: <CustomNext />,
        prevArrow: <CustomPrev />,
        beforeChange: (oldIndex: number, next: number) => {
            if (next > oldIndex || (oldIndex === mediaItems.length - 1 && next === 0)) {
                setDirection('next');
            } else {
                setDirection('prev');
            }
            setCurrentSlide(next);
        },
        responsive: [
            { breakpoint: 1024, settings: { slidesToShow: 4 } },
            { breakpoint: 768, settings: { slidesToShow: 3 } },
            { breakpoint: 600, settings: { slidesToShow: 3 } },
            { breakpoint: 480, settings: { slidesToShow: 3 } },
        ],
    };

    return (
        <section id='businessVerticals' className="relative business_vertical_section w-full h-auto max-md:bg-[#000]">
            <div className="md:pt-[40px] pb-6 w-full text-center max-md:text-left max-md:px-[10px] max-md:pb-[30px] bg-[#000] md:bg-[#E3E3E3]">
                <motion.h1
                    initial={{ opacity: 0, x: -100 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
                    viewport={{ once: false, amount: 0.3 }}
                    className="text-[#EE1C25] text-[50px] max-xl:text-[35px] max-md:text-[26px] italic font-normal leading-[105%] tracking-[-4%]"
                >
                    {sectionTitleLine1}
                </motion.h1>
                <h2 className="text-[#EE1C25] text-[50px] max-xl:text-[35px] max-md:text-[26px] italic font-normal leading-[105%] tracking-[-4%] uppercase">
                    {sectionTitleLine2}
                </h2>
            </div>

            <div className="w-full flex flex-col justify-end pt-25 pb-25 relative z-[1] max-md:pt-0 max-md:pb-[30px] overflow-hidden">
                <div className="relative z-10 max-md:order-2 max-w-[690px] max-lg:max-w-[490px] max-md:max-w-full ml-auto">
                    <div className="w-full flex justify-end max-md:pt-[50px]">
                        {/* TEXT BLOCK ANIMATION */}
                        <motion.div
                            key={currentSlide + '-text'}
                            variants={textVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: false, amount: 0.3 }}
                            className="max-w-[400px] w-full max-lg:max-w-[320px] max-md:max-w-full max-md:mr-0 max-md:px-4 flex flex-col justify-end mr-20 max-lg:mr-10 max-md:min-h-[190px] max-md:justify-start "
                        >
                            <h6 className="flex flex-col text-white text-[30px] max-xl:text-[26px] mb-4 leading-[105%] tracking-[-3%] uppercase max-lg:text-[24px] max-md:text-[22px]">
                                <span className="font-normal">{mediaItems[currentSlide]?.itemTitleLine1}</span>{' '}
                                {mediaItems[currentSlide]?.itemTitleLine2}
                            </h6>
                            <div className="text-white text-[14px] font-normal leading-[150%] tracking-[-2%] mb-6">
                                <LexicalViewer value={mediaItems[currentSlide]?.itemDescription} />
                            </div>
                            <div className="flex flex-row gap-4">
                                <Link
                                    href={mediaItems[currentSlide]?.button1Url}
                                    target={mediaItems[0]?.isButton1Internal ? '_self' : '_blank'}
                                    className="btn_red max-xl:!text-[14px] max-md:!text-[12px]"
                                >
                                    {mediaItems[currentSlide]?.button1Label}
                                </Link>
                                <Link
                                    href={mediaItems[currentSlide]?.button2Url}
                                    target={mediaItems[currentSlide]?.isButton2Internal ? '_self' : '_blank'}
                                    className="btn_grey max-xl:!text-[14px] max-md:!text-[12px]"
                                >
                                    {mediaItems[currentSlide]?.button2Label}
                                </Link>
                            </div>
                        </motion.div>
                    </div>

                    <div className="w-full flex justify-end">
                        <div className="relative max-w-[690px] max-lg:max-w-[490px] max-md:max-w-full max-md:px-4 py-8 ">
                            <Slider ref={sliderRef} {...settings}>
                                {mediaItems.map((item: any, index: number) => (
                                    <div key={index} className="px-2">
                                        <div
                                            className="transition text-center relative cursor-pointer"
                                            onClick={() => {
                                                if (index > currentSlide) {
                                                    setDirection('next');
                                                } else if (index < currentSlide) {
                                                    setDirection('prev');
                                                }
                                                setCurrentSlide(index);
                                                sliderRef.current?.slickGoTo(index);
                                            }}
                                        >
                                            {
                                                item?.productImage?.url &&
                                                <Image
                                                    src={item?.productImage?.url}
                                                    alt={item?.productImage?.alt}
                                                    width={278}
                                                    height={352}
                                                    className="object-cover"
                                                    priority
                                                />
                                            }
                                            <p className="absolute bottom-3 left-3 text-white text-[15px] max-lg:text-[14px] text-left font-medium leading-none max-md:text-[12px]">
                                                {item?.productName}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </Slider>
                        </div>
                    </div>
                </div>

                {/* BACKGROUND IMAGE ANIMATION */}
                <div className="absolute inset-0 -z-10 max-md:static max-md:order-1">
                    <motion.div
                        key={currentSlide + '-bg'}
                        custom={direction}
                        variants={bgVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: false, amount: 0.3 }}
                        className="w-full h-full relative"
                    >
                        <Link href={mediaItems[currentSlide]?.button1Url} className="block w-full h-full relative">
                            {
                                mediaItems[currentSlide]?.backgroundImage?.url &&
                                <Image
                                    src={mediaItems[currentSlide]?.backgroundImage?.url}
                                    alt={mediaItems[currentSlide]?.backgroundImage?.alt}
                                    fill
                                    className="object-cover bg-center !static max-md:hidden"
                                    priority
                                />
                            }
                            {
                                mediaItems[currentSlide]?.mobileBackgroundImage?.url &&
                                <Image
                                    src={mediaItems[currentSlide]?.mobileBackgroundImage?.url}
                                    alt={mediaItems[currentSlide]?.mobileBackgroundImage?.alt}
                                    fill
                                    className="object-cover bg-center !static max-md:block hidden w-full !h-[250px]"
                                    priority
                                />
                            }
                        </Link>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
