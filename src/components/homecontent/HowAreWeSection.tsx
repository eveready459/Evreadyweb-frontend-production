'use client';
import React, { useState } from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

type Content = {
    legacy: any
}

const PrevArrow = ({ onClick, setDirection }: any) => (
    <button
        onClick={() => {
            setDirection('prev');
            onClick();
        }}
        className="w-[49px] h-[49px] z-10 absolute bottom-1/2 left-0 rounded-full border border-white flex items-center justify-center text-white cursor-pointer max-md:left-[42%] max-md:translate-x-[-50%] max-md:-bottom-15 transition-all duration-300"
    >
        <Image
            src="/images/arrow_left_white.svg"
            alt="leftarrow"
            width={6}
            height={6}
            priority
        />
    </button>
);

const NextArrow = ({ onClick, setDirection }: any) => (
    <button
        onClick={() => {
            setDirection('next');
            onClick();
        }}
        className="w-[49px] h-[49px] z-10 absolute bottom-1/2 right-0 rounded-full border border-white flex items-center justify-center text-white max-md:left-[58%] max-md:translate-x-[-50%] max-md:-bottom-15 max-md:right-auto cursor-pointer transition-all duration-300"
    >
        <Image
            src="/images/arrow_right_white.svg"
            alt="rightarrow"
            width={6}
            height={6}
            priority
        />
    </button>
);

export default function HowAreWeSection({ legacy }: Content) {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [direction, setDirection] = useState<'prev' | 'next'>('next');

    const settings = {
        dots: false,
        arrows: true,
        infinite: true,
        speed: 2000,
        autoplay: false,
        fade: true,
        autoplaySpeed: 4000,
        slidesToShow: 1,
        slidesToScroll: 1,
        beforeChange: (_: number, next: number) => setCurrentSlide(next),
        prevArrow: <PrevArrow setDirection={setDirection} />,
        nextArrow: <NextArrow setDirection={setDirection} />,
    };

    const fadeRight = (delay: number) => ({
        hidden: { opacity: 0, x: 200 },
        visible: { opacity: 1, x: 0, transition: { delay, duration: 1 } },
        exit: { opacity: 0, transition: { duration: 0.8 } }
    });

    const fadeIn = (delay: number) => ({
        hidden: { opacity: 0, scale: 0.95 },
        visible: { opacity: 1, scale: 1, transition: { delay, duration: 1 } },
        exit: { opacity: 0, transition: { duration: 0.8 } }
    });

    return (
        <section className="relative w-full bg-black text-white overflow-hidden max-md:pb-15">
            <div className="relative z-10 w-full mx-auto px-6 pt-20 flex flex-col gap-6 max-md:px-3">
                <div className="text-white">
                    <div className='px-[114px] max-lg:px-[30px] max-md:px-0'>
                        <motion.h2
                            initial={{ opacity: 0, x: -100 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
                            viewport={{ once: false, amount: 0.3 }}
                            className="text-[50px] max-xl:text-[35px] max-md:text-[26px] italic leading-[115%] mb-4 text-[#EE1C25]"
                        >
                            {legacy?.legacyHeading1}<br />
                            {legacy?.legacyHeading2}
                        </motion.h2>
                    </div>
                    <Slider {...settings}>
                        {legacy?.legacyCards.map((item: any, index: number) => {
                            const isImage = item?.cardmedia?.mimeType?.startsWith('image/');
                            // const prefix = item?.cardmedia?.prefix || '';
                            // const mediaSrc = item?.cardmedia?.filename || '';
                            // const prefix = item?.cardmedia?.prefix || '';
                            const mediaSrc = item?.cardmedia?.url || '';
                            const alt = item?.cardmedia?.alt || '';
                            const heading = item?.cardTitle || '';
                            const description = item?.cardDescription || '';
                            const position = item?.position || 'left';
                            const button = item?.ctaButtons?.buttonText || 'Learn More';
                            const buttonlink = item?.ctaButtons?.buttonUrl || '/';
                            const isInternal = item?.ctaButtons?.isInternalLink || true;
                            const isActive = currentSlide === index;

                            return (
                                <div key={index} className='max-md:px-[10px]'>
                                    <AnimatePresence mode="wait">
                                        {isActive && (
                                            isImage ? (position === 'left' ?
                                                <div className='flex flex-col items-center gap-10'>
                                                    <div className="w-full relative px-[110px] pb-[120px] max-lg:px-[30px] max-md:px-0">
                                                        <motion.h2
                                                            key={currentSlide + "-heading-left"}
                                                            variants={fadeRight(0.2)}
                                                            initial="hidden"
                                                            whileInView="visible"
                                                            viewport={{ once: false, amount: 0.3 }}
                                                            exit="exit"
                                                            className="text-[40px] max-xl:text-[28px] max-md:text-[22px] leading-[110%] max-w-[512px] tracking-[-3%] font-semibold mb-4 italic"
                                                        >
                                                            {heading}
                                                        </motion.h2>
                                                        <div className='pl-[320px] pt-[20px] max-xl:pl-0 max-md:order-2'>
                                                            <motion.p
                                                                key={currentSlide + "-desc-left"}
                                                                variants={fadeRight(0.4)}
                                                                initial="hidden"
                                                                whileInView="visible"
                                                                viewport={{ once: false, amount: 0.3 }}
                                                                exit="exit"
                                                                className="text-gray-300 mb-6 font-normal text-[20px] leading-[130%] tracking-[-3%] max-w-[900px] max-xl:text-[16px] max-md:leading-[1.2]"
                                                            >
                                                                {description}
                                                            </motion.p>
                                                            <motion.div
                                                                key={currentSlide + "-btn-left"}
                                                                variants={fadeRight(0.6)}
                                                                initial="hidden"
                                                                whileInView="visible"
                                                                viewport={{ once: false, amount: 0.3 }}
                                                                exit="exit"
                                                            >
                                                                <Link href={buttonlink} target={isInternal ? '_self' : '_blank'}>
                                                                    <button className="btn_red max-xl:!text-[14px] max-md:!text-[12px]">
                                                                        {button}
                                                                    </button>
                                                                </Link>
                                                            </motion.div>
                                                        </div>
                                                        <motion.div
                                                            key={currentSlide + "-img-left"}
                                                            variants={fadeRight(0.3)}
                                                            initial="hidden"
                                                            whileInView="visible"
                                                            viewport={{ once: false, amount: 0.3 }}
                                                            exit="exit"
                                                            className="absolute max-xl:relative -bottom-[70px] left-0"
                                                        >
                                                            <Image
                                                                src={mediaSrc}
                                                                alt={alt}
                                                                priority
                                                                className="w-[384px] max-xl:mx-auto h-auto object-cover"
                                                                width={384}
                                                                height={384}
                                                            />
                                                        </motion.div>
                                                    </div>
                                                </div>
                                                :
                                                <div className='flex flex-row max-xl:flex-col justify-between gap-10 px-[110px] max-lg:px-[30px] max-md:px-0'>
                                                    <div className="w-[60%] pb-20 max-xl:w-full max-xl:pb-5 max-md:order-2">
                                                        <motion.h2
                                                            key={currentSlide + "-heading-right"}
                                                            variants={fadeRight(0.2)}
                                                            initial="hidden"
                                                            whileInView="visible"
                                                            viewport={{ once: false, amount: 0.3 }}
                                                            exit="exit"
                                                            className="text-[40px] max-xl:text-[28px] max-md:text-[22px] font-semibold mb-4 leading-[130%]"
                                                        >
                                                            {heading}
                                                        </motion.h2>
                                                        <motion.p
                                                            key={currentSlide + "-desc-right"}
                                                            variants={fadeRight(0.4)}
                                                            initial="hidden"
                                                            whileInView="visible"
                                                            viewport={{ once: false, amount: 0.3 }}
                                                            exit="exit"
                                                            className="text-gray-300 mb-6 font-normal text-[18px] leading-[170%] tracking-[-3%] max-xl:text-[16px] max-md:leading-[1.2]"
                                                        >
                                                            {description}
                                                        </motion.p>
                                                        <motion.div
                                                            key={currentSlide + "-btn-right"}
                                                            variants={fadeRight(0.6)}
                                                            initial="hidden"
                                                            whileInView="visible"
                                                            viewport={{ once: false, amount: 0.3 }}
                                                            exit="exit"
                                                        >
                                                            <Link href={buttonlink} target={isInternal ? '_self' : '_blank'}>
                                                                <button className="btn_red max-xl:!text-[14px] max-md:!text-[12px]">
                                                                    {button}
                                                                </button>
                                                            </Link>
                                                        </motion.div>
                                                    </div>
                                                    <motion.div
                                                        key={currentSlide + "-img-right"}
                                                        variants={fadeRight(0.3)}
                                                        initial="hidden"
                                                        whileInView={isActive ? "visible" : "hidden"}
                                                        viewport={{ once: false, amount: 0.3 }}
                                                        exit="exit"
                                                        className="w-[40%] flex justify-end mt-8 text-right max-xl:w-full max-xl:mx-auto max-xl:justify-center max-xl:pb-20 max-md:pb-0"
                                                    >
                                                        <Image
                                                            src={mediaSrc}
                                                            alt={alt}
                                                            priority
                                                            className="w-[420px] h-[313px] object-cover lg:mb-12 max-md:w-full max-md:h-[250px]"
                                                            width={384}
                                                            height={384}
                                                        />
                                                    </motion.div>
                                                </div>
                                            ) : (
                                                <div className='flex flex-row max-xl:flex-col items-center justify-between gap-10 px-[110px] max-lg:px-[30px] max-md:px-0'>
                                                    <div className="w-[60%] pb-20 max-xl:w-full max-xl:pb-5 max-md:order-2">
                                                        <motion.h2
                                                            key={currentSlide + "-heading-video"}
                                                            variants={fadeRight(0.2)}
                                                            initial="hidden"
                                                            whileInView="visible"
                                                            viewport={{ once: false, amount: 0.3 }}
                                                            exit="exit"
                                                            className="text-[40px] max-xl:text-[28px] max-md:text-[22px] font-semibold mb-4 leading-[130%]"
                                                        >
                                                            {heading}
                                                        </motion.h2>
                                                        <motion.p
                                                            key={currentSlide + "-desc-video"}
                                                            variants={fadeRight(0.4)}
                                                            initial="hidden"
                                                            whileInView="visible"
                                                            viewport={{ once: false, amount: 0.3 }}
                                                            exit="exit"
                                                            className="text-gray-300 mb-6 font-normal text-[18px] leading-[170%] tracking-[-3%] max-xl:text-[16px] max-md:leading-[1.2]"
                                                        >
                                                            {description}
                                                        </motion.p>
                                                        <motion.div
                                                            key={currentSlide + "-btn-video"}
                                                            variants={fadeRight(0.6)}
                                                            initial="hidden"
                                                            whileInView="visible"
                                                            viewport={{ once: false, amount: 0.3 }}
                                                            exit="exit"
                                                        >
                                                            <Link href={buttonlink} target={isInternal ? '_self' : '_blank'}>
                                                                <button className="btn_red max-xl:!text-[14px] max-md:!text-[12px]">
                                                                    {button}
                                                                </button>
                                                            </Link>
                                                        </motion.div>
                                                    </div>
                                                    <motion.div
                                                        key={currentSlide + "-video"}
                                                        variants={fadeRight(0.3)}
                                                        initial="hidden"
                                                        whileInView="visible"
                                                        viewport={{ once: false, amount: 0.3 }}
                                                        exit="exit"
                                                        className="w-[40%] flex justify-end text-right max-xl:w-full max-xl:mx-auto max-xl:justify-center max-xl:pb-20 max-md:pb-0"
                                                    >
                                                        <video
                                                            src={mediaSrc}
                                                            className="w-[420px] h-[313px] mt-8 object-cover"
                                                            autoPlay
                                                            loop
                                                            muted
                                                            playsInline
                                                        />
                                                    </motion.div>
                                                </div>
                                            )
                                        )}
                                    </AnimatePresence>
                                </div>
                            );
                        })}
                    </Slider>
                </div>
            </div>
        </section>
    );
}
