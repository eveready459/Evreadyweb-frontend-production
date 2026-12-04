'use client';
import React from 'react';
import Image from 'next/image';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { motion, Variants } from "framer-motion";
import Link from 'next/link';

const heading1Variants: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.8, ease: "easeOut" as const }
    }
};

const heading2Variants: Variants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: { duration: 1, ease: "easeOut" as const, delay: 0.3 }
    }
};

type Content = {
    social: any
}
export default function SocialSlider({ social }: Content) {
    
    const { title1, title2, socialworld } = social;
    const length = socialworld?.length;
    const settings = {
        dots: false,
        arrows: false,
        infinite: length > 6 ? true : false,
        speed: 500,
        slidesToShow: 6,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 3000,
        responsive: [
            {
                breakpoint: 1199,
                settings: {
                    slidesToShow: 4,
                    autoplay: true,
                    infinite: length > 4 ? true : false,
                },
            },
            {
                breakpoint: 991,
                settings: {
                    slidesToShow: 3,
                    autoplay: true,
                    infinite: length > 3 ? true : false,
                },
            },
            {
                breakpoint: 767,
                settings: {
                    slidesToShow: 2,
                    infinite: length > 2 ? true : false,
                    arrows: false,
                    centerMode: true,
                    centerPadding: '60px',
                },
            },
            {
                breakpoint: 575,
                settings: {
                    slidesToShow: 1,
                    infinite: length > 1 ? true : false,
                    arrows: false,
                    centerMode: true,
                    centerPadding: '80px',
                },
            },
        ],
    }

    return (
        <section className="bg-white py-18 px-0 overflow-hidden social_slider_wrap">
            <div className="text-center mb-8 max-md:px-[15px]">
                <motion.h2
                    variants={heading1Variants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: false, amount: 0.3 }} // triggers when 30% visible
                    className="text-[#676767] text-[30px] max-xl:text-[28px] max-md:text-[22px] italic leading-none font-normal uppercase"
                >{title1}</motion.h2>
                <motion.h3
                    variants={heading2Variants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: false, amount: 0.3 }}
                    className="text-[#EE1C25] text-[50px] max-xl:text-[35px] max-md:text-[26px] font-normal italic mt-3 mb-15 max-xl:mt-1 uppercase leading-none"
                >{title2}</motion.h3>
            </div>

            <Slider {...settings} className='px-[0] max-lg:px-[50px] max-md:px-[0] max-sm:px-[0]'>
                {socialworld.map((src: any, index: number) => (
                    <div key={index}>
                        <Link href={src?.socialmedia?.link} target='_blank' >
                            <div className='group relative overflow-hidden px-[0] max-lg:px-[1px]'>
                                {
                                    src?.img?.url &&
                                    <Image
                                        src={src?.img?.url}
                                        alt={src?.img?.alt}
                                        priority
                                        className="w-full max-2xl:h-[411px] object-cover max-xl:h-auto"
                                        width={200}
                                        height={411}
                                    />
                                }
                                <div className='absolute bottom-3 z-20 right-5'>
                                    {
                                        src?.socialmedia?.icon?.url &&
                                        <Image
                                            priority
                                            src={src?.socialmedia?.icon?.url}
                                            alt={src?.socialmedia?.icon?.alt}
                                            width={33}
                                            height={33}
                                        />
                                    }
                                </div>
                                <div className="absolute top-0 bg-black/40 w-full opacity-0 !mt-0 h-full group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                    <video
                                        className="w-full h-full object-cover"
                                        autoPlay
                                        loop
                                        muted
                                        playsInline
                                    >
                                        <source src={src?.bgmedia?.url} type="video/mp4" />
                                    </video>
                                </div>
                            </div>
                        </Link>
                    </div>
                ))}
            </Slider>
        </section>
    );
}
