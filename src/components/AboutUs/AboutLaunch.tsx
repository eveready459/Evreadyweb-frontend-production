"use client";
import Image from "next/image";
import { useState, useEffect } from 'react';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { motion } from "framer-motion";
export default function AboutLaunch({ data }: any) {
    const [isMobile, setIsMobile] = useState(false);
    const [isVideoOpen, setIsVideoOpen] = useState(false);
    const [videoUrl, setVideoUrl] = useState<string | null>(null);
    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth <= 768); // Adjust mobile breakpoint if needed
        };

        window.addEventListener('resize', handleResize);
        handleResize(); // Check on initial load

        return () => window.removeEventListener('resize', handleResize);
    }, []);
    const settings = {
        dots: true,
        infinite: true,
        arrows: false,
        speed: 600,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 8000,
        appendDots: (dots: React.ReactNode) => (
            <div className="mt-0">
                <ul className="w-auto py-2 flex justify-center rounded-full items-center">{dots}</ul>
            </div>
        ),
        customPaging: (i: number) => (
            <div className="w-[11px] h-[11px] max-sm:w-[9px] max-sm:h-[9px] rounded-full bg-white hover:bg-[#EE1C25] transition" />
        ),
    };
    // 🎥 Open Video Modal
    const openVideo = (url: string) => {
        setVideoUrl(url);
        setIsVideoOpen(true);
    };
    const openVideoModal = (url: string) => {
        const embedUrl = url.replace("watch?v=", "embed/"); // convert to YouTube embed format
        setVideoUrl(embedUrl);
        setIsVideoOpen(true);
    };
    return (
        <>
            <section className="w-full bg-[#D7D7D7] pt-18 pb-24 px-13 flex justify-center max-md:px-[20px] max-md:pt-4 max-md:pb-14">
                <div className="w-full flex flex-row max-lg:flex-col gap-8">
                    {/* Left Image Section */}
                    <div className="relative w-[545px] max-xl:w-[420px] max-lg:w-full about_img_slider">
                        {/* <Image
                        src={isMobile ? data?.aboutImage.url : data?.aboutMobileImage.url} // replace with your actual image path
                        alt={data?.aboutImage.alt}
                        width={600}
                        height={400}
                        className="object-cover"
                    /> */}
                        <Slider {...settings}>
                            {data?.media.map((img: { thumbnail: { url: string, alt: string }, videoLink: string, video: { url: string, alt: string } }, idx: number) => (
                                <div
                                    key={idx}
                                    className="!flex justify-center items-center relative w-full h-[400px]"
                                >
                                    <div className="relative w-full h-[400px] max-md:h-[300px]">
                                        {
                                            img?.thumbnail?.url &&
                                            <Image
                                                src={img?.thumbnail?.url}
                                                alt={img?.thumbnail?.alt}
                                                fill
                                                sizes="(max-width: 768px) 100vw, 545px"
                                                className="object-cover"
                                                priority={idx === 0}
                                            />
                                        }
                                        {(img.video?.url || img?.videoLink) && (
                                            <button
                                                onClick={() => openVideoModal(img.video?.url || img?.videoLink)}
                                                className="absolute inset-0 flex items-center justify-center cursor-pointer bg-black/10 hover:bg-black/20 transition"
                                            >
                                                <div className="w-[70px] h-[70px] border-2 border-[#EF3E40] rounded-full flex items-center justify-center bg-white/80 hover:bg-white transition">
                                                    <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[10px] border-l-[#EE1C25] border-b-[8px] border-b-transparent ml-[3px]"></div>
                                                </div>
                                            </button>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </Slider>
                        {/* Bottom Right Overlay Logo */}
                        {/* <div className="absolute -bottom-12 -right-18 max-md:-bottom-0 max-md:-right-10 flex items-center justify-center">
                            <Image
                                src="/images/give-me-red-logo.png" // replace with your logo path
                                alt="Give Me Red Logo"
                                width={197}
                                height={197}
                                className="object-contain max-md:h-[120px]"
                            />
                        </div> */}
                    </div>

                    {/* Right Content Section */}
                    <div className="flex-1 max-lg:w-full">
                        <h3 className="text-[36px] max-md:text-[26px] font-extrabold uppercase italic leading-[94%] tracking-[-4%] text-[#070707] mb-2">
                            {data?.launchSectionHeadingOne}
                        </h3>
                        <h2 className="text-[70px] max-lg:text-[45px] max-md:text-[36px] font-extrabold uppercase italic leading-[94%] tracking-[-4%] text-[#EE1C25] mb-5">
                            {data?.launchSectionHeadingTwo}
                        </h2>
                        <p className="text-[20px] max-md:text-[14px] max-md:pr-0 font-normal leading-[124%] tracking-[-4%] text-[#4B4B4B] pl-20 max-2xl:pl-14 max-2xl:pr-8 max-lg:pl-0">
                            {data?.launchSectionDescription}
                        </p>
                    </div>
                </div>
            </section>
            {/* 🎬 VIDEO MODAL */}
            {isVideoOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center"
                    onClick={() => setIsVideoOpen(false)}
                >
                    <motion.div
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{ duration: 0.4 }}
                        className="relative bg-white w-[80%] max-w-4xl aspect-video overflow-hidden p-10 max-sm:p-4 border-4 border-[#EE1C25]"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            onClick={() => setIsVideoOpen(false)}
                            className="absolute top-0 right-0 bg-[#EE1C25] text-white w-10 h-10 flex items-center justify-center cursor-pointer"
                        >
                            <span className="transition-transform duration-500 rotate-0 hover:-rotate-180">
                                ✕
                            </span>
                        </button>
                        {videoUrl && (
                            <iframe
                                width="100%"
                                height="100%"
                                src={`${videoUrl}?autoplay=1`}
                                title="YouTube video player"
                                allow="autoplay; encrypted-media"
                                allowFullScreen
                            />
                        )}
                    </motion.div>
                </motion.div>
            )}
        </>
    );
}
