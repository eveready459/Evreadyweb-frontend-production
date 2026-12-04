"use client";
import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import dynamic from "next/dynamic";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Slider: any = dynamic(() => import("react-slick"), { ssr: false });

export default function PartnersMeetsSection({ data }: any) {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedIndex, setSelectedIndex] = useState<number>(0);
    const mainSliderRef = useRef<any>(null);
    const modalSliderRef = useRef<any>(null);
    const [slidesToShow, setSlidesToShow] = useState(2);

    useEffect(() => {
        const updateSlides = () => {
            const w = window.innerWidth;
            if (w < 767) setSlidesToShow(1);
            else setSlidesToShow(2);
        };
        updateSlides();
        window.addEventListener("resize", updateSlides);
        return () => window.removeEventListener("resize", updateSlides);
    }, []);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => {
            document.body.style.overflow = "";
        };
    }, [isOpen]);

    const showArrows = data?.points?.length > slidesToShow;

    const settings = {
        dots: false,
        arrows: false,
        infinite: showArrows,
        speed: 600,
        slidesToShow,
        slidesToScroll: 1,
        autoplay: showArrows,
        autoplaySpeed: 5000,
        responsive: [
            { breakpoint: 1199, settings: { slidesToShow: 2 } },
            { breakpoint: 768, settings: { slidesToShow: 2 } },
            { breakpoint: 767, settings: { slidesToShow: 1 } },
        ],
    };

    return (
        <>
            <section className="relative w-full mx-auto px-12 py-15 max-lg:pb-10 max-lg:px-3 max-md:px-2">
                <div className="relative max-sm:pb-15">
                    <div className="max-md:max-w-[80%] max-sm:max-w-full">
                        <motion.h2
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            viewport={{ once: true }}
                            className="text-[50px] max-lg:text-[40px] max-md:text-[35px] max-sm:text-[28px] max-sm:text-center text-[#ee1c25] font-light leading-[100%] tracking-[-3%] italic uppercase mb-2"
                        >
                            {data?.heading}
                        </motion.h2>

                        <motion.p
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                            viewport={{ once: true }}
                            className="text-[18px] max-lg:text-[16px] max-md:text-[15px] max-sm:text-[14px] max-sm:text-center text-[#000] font-normal leading-[100%] tracking-[-3%] capitalize"
                        >
                            {data?.description}
                        </motion.p>
                    </div>

                    <div className="pt-5">
                        <Slider ref={mainSliderRef} {...settings}>
                            {data?.points.map((img: any, idx: number) => (
                                <div key={idx} className="px-3">
                                    <div
                                        className="relative w-full h-[405px] max-lg:h-[340px] max-md:h-[290px] overflow-hidden group"
                                        onClick={() => { setSelectedIndex(idx); setIsOpen(true); }}
                                    >
                                        {img?.thumbnailDesktop?.url && (
                                            <Image
                                                src={img.thumbnailDesktop.url}
                                                alt={img.thumbnailDesktop.alt}
                                                fill
                                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                                                quality={100}
                                            />
                                        )}
                                        <span className="absolute inset-0 flex items-center justify-center cursor-pointer">
                                            <Image
                                                src="/images/video_play.png"
                                                alt="Play"
                                                width={100}
                                                height={100}
                                                quality={100}
                                                className="max-xl:w-[70px] max-xl:h-[70px]"
                                            />
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </Slider>
                    </div>

                    {showArrows && (
                        <div className="flex items-center gap-0 mt-5 md:mt-0 max-sm:w-full max-sm:justify-center max-md:mt-0 absolute top-0 right-0 max-sm:top-auto max-sm:bottom-0 z-10">
                            <button
                                onClick={() => mainSliderRef.current?.slickPrev()}
                                className="w-[49px] h-[49px] bg-white border border-[#818181] flex items-center justify-center cursor-pointer transition-all -mr-[1px]"
                            >
                                <Image src="/images/arrow_left.svg" alt="prev" width={6} height={6} />
                            </button>

                            <button
                                onClick={() => mainSliderRef.current?.slickNext()}
                                className="w-[49px] h-[49px] bg-white border border-[#818181] flex items-center justify-center cursor-pointer transition-all"
                            >
                                <Image src="/images/arrow_right.svg" alt="next" width={6} height={6} />
                            </button>
                        </div>
                    )}
                </div>
            </section>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 joy_slider"
                        onClick={() => setIsOpen(false)}
                    >
                        <motion.div
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ duration: 0.5, ease: "easeOut" }}
                            className="relative bg-white w-full max-w-[884px] p-8 max-lg:p-4 z-50 border-4 border-[#EE1C25] aspect-video"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                className="absolute top-0 right-0 z-20 bg-[#EE1C25] text-white w-10 max-lg:w-8 h-10 max-lg:h-8 flex items-center justify-center cursor-pointer"
                                onClick={() => setIsOpen(false)}
                            >
                                ✕
                            </button>

                            <iframe
                                src="https://web-assets-buckets.s3.ap-south-1.amazonaws.com/uat/banners/Eveready_Powerup_Kolkata_video.mp4"
                                title=""
                                className="w-full h-full"
                                allow="autoplay; encrypted-media"
                                allowFullScreen
                            ></iframe>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
