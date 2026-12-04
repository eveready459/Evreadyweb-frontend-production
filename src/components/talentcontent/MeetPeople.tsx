'use client';
import React, { useState, useRef } from 'react';
import Slider from 'react-slick';
import Image from 'next/image';
import LexicalViewer from "@/components/common/LexicalViewer";
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { AnimatePresence, motion } from "framer-motion";

const CustomNext = ({ onClick }: any) => (
    <button
        onClick={onClick}
        className="w-[49px] h-[49px] absolute top-13 -right-10 flex items-center justify-center cursor-pointer z-10 max-lg:right-0 max-md:-right-[20px]"
    >
        <Image src="/images/arrow_right.svg" alt="Next" width={10} height={10} />
    </button>
);

const CustomPrev = ({ onClick }: any) => (
    <button
        onClick={onClick}
        className="w-[49px] h-[49px] absolute top-13 -left-10 flex items-center justify-center cursor-pointer z-10 max-lg:left-0 max-md:-left-[20px]"
    >
        <Image src="/images/arrow_left.svg" alt="Prev" width={10} height={10} />
    </button>
);

type Content = {
    data: any;
};

export default function MeetPeople({ data }: Content) {
    const [showModal, setShowModal] = useState(false);
    const [activeVideo, setActiveVideo] = useState('');
    const [activeIndex, setActiveIndex] = useState(0);

    const [prevIndex, setPrevIndex] = useState(0);
    const direction = activeIndex > prevIndex ? 1 : -1;

    const sliderRef = useRef<Slider | null>(null);

    const openModal = (videoUrl: string) => {
        setActiveVideo(videoUrl);
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
        setActiveVideo('');
    };

    const settings = {
        infinite: true,
        slidesToShow: 5,
        slidesToScroll: 1,
        centerMode: true,
        centerPadding: '0px',
        autoplay: false,
        arrows: true,
        nextArrow: <CustomNext />,
        prevArrow: <CustomPrev />,
        focusOnSelect: true,
        speed: 500,
        beforeChange: (_oldIndex: number, newIndex: number) => {
            setActiveIndex(newIndex);
        },
        afterChange: (index: number) => {
            setPrevIndex(activeIndex);
            setActiveIndex(index);
        },
        responsive: [
            {
                breakpoint: 1024,
                settings: { slidesToShow: 5, arrows: false, centerMode: true, centerPadding: '20px', autoplay: true, },
            },
            {
                breakpoint: 767,
                settings: { slidesToShow: 3, arrows: false, centerMode: true, centerPadding: '0px', autoplay: true, },
            },
        ],
    };

    return (
        <section className="bg-white py-28 text-center max-lg:px-[0] max-lg:py-10 max-lg:pt-25 max-md:overflow-hidden">
            <motion.h2 
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
                viewport={{ once: false, amount: 0.3 }}
                className="text-[54px] font-normal italic leading-[105%] tracking-[-1%] uppercase text-[#EE1C25] mb-6 max-xl:text-[40px] max-lg:text-[30px] max-md:text-[26px] max-lg:px-[20px]">
                {data?.testimonialHeading}
            </motion.h2>

            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
                viewport={{ once: false, amount: 0.3 }}
                className="max-w-[957px] min-h-[120px] max-md:min-h-[200px] mx-auto text-[18px] font-normal leading-[165%] tracking-[0%] text-[#505050] mb-12  max-xl:text-[16px] testimonials_section relative max-lg:px-[20px] max-md:mb-0">
                <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                        key={activeIndex}
                        initial={{ opacity: 0, x: 30 * direction }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -30 * direction }}
                        transition={{ duration: 0.5, ease: 'easeInOut' }}
                    >
                        <LexicalViewer
                            value={data?.selectedTestimonial[activeIndex]?.testimonialslist?.testimonialMessages}
                            className="max-md:text-[14px] text-[17px] max-md:leading-[20px]"
                        />
                    </motion.div>
                </AnimatePresence>
            </motion.div>

            <div className="max-w-3xl mx-auto max-md:pt-10 min-h-[290px] testimonial_slider max-lg:pl-7">
                <Slider ref={sliderRef} {...settings}>
                    {data?.selectedTestimonial?.map((person: any, idx: number) => {
                        const isActive = idx === activeIndex % data?.selectedTestimonial.length;
                        const hasVideo = Boolean(person?.testimonialslist?.type === 'video');
                        return (
                            <motion.div 
                            initial={{ opacity: 0, x: 0 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
                            viewport={{ once: false, amount: 0.3 }}
                            key={idx}>
                                <div
                                    className={`testi-img relative mx-auto rounded-full cursor-pointer group transition-all duration-300 w-[82px] h-[82px] max-md:w-[60px] max-md:h-[60px] mt-9 mb-9 max-md:mt-5`}
                                    onClick={() => {
                                        if (person?.testimonialslist?.testimonialVideo?.url) {
                                            openModal(
                                                `${person.testimonialslist?.testimonialVideo?.url}`
                                            );
                                        }
                                    }}
                                >
                                    {
                                        person?.testimonialslist?.personImage?.url &&
                                        <Image
                                            src={person?.testimonialslist?.personImage?.url}
                                            alt={person?.testimonialslist?.personImage?.alt}
                                            fill
                                            className="object-cover rounded-full transition-all duration-300"
                                            priority
                                        />
                                    }

                                    {hasVideo && (
                                        <div
                                            className={`testi-video absolute left-1/2 -translate-x-1/2 transition-all duration-300 w-[28px] h-[28px] -bottom-[5px]`}
                                        >
                                            <Image
                                                src="/images/video_play_icon.svg"
                                                alt="Play Icon"
                                                fill
                                                className="object-contain"
                                                priority
                                            />
                                        </div>
                                    )}
                                </div>

                                <div className='testi-cont opacity-0 invisible hidden'>
                                    <p className="text-[16px] font-extrabold italic leading-[100%] tracking-[-3%] uppercase text-[#EE1C25] mt-6 max-md:text-[14px]">
                                        {person?.testimonialslist?.personName}
                                    </p>
                                    <p className="text-[14px] font-normal leading-[100%] tracking-[-3%] text-[#252525] mt-2 max-md:text-[12px]">
                                        {person?.testimonialslist?.personDesignation}
                                    </p>
                                </div>
                            </motion.div>
                        );
                    })}
                </Slider>
            </div>

            {showModal && (
                <div className="fixed inset-0 z-50 bg-[#00000096] flex items-center justify-center">
                    <div className="relative bg-white w-[96%] max-w-3xl p-4">
                        <button
                            onClick={closeModal}
                            className="absolute -top-4 -right-4 bg-red-600 cursor-pointer text-white rounded-full w-10 h-10 text-xl"
                        >
                            &times;
                        </button>
                        <div className="aspect-w-16 aspect-h-9 w-full">
                            <iframe
                                src={activeVideo}
                                title="Video"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                                className="w-full h-[400px]"
                            />
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}