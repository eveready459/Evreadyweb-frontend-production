"use client";
import Image from "next/image";
import { useState, useEffect } from 'react';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import LexicalViewer from "../common/LexicalViewer";

export default function GiveMeRedSection({ data }: any) {
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth <= 768); // Adjust mobile breakpoint if needed
        };

        window.addEventListener('resize', handleResize);
        handleResize(); // Check on initial load

        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // ✅ Local slider images
    const bottomSliderImages = [
        { url: "/images/give_me_red_1.jpg", alt: "Give Me Red" },
        { url: "/images/give_me_red_1.jpg", alt: "Give Me Red" },
    ];

    // ✅ Slick settings
    const settings = {
        dots: true,
        infinite: true,
        arrows: false,
        speed: 600,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 5000,
        appendDots: (dots: React.ReactNode) => (
            <div className="mt-3">
                <ul className="flex justify-center space-x-2 items-center">{dots}</ul>
            </div>
        ),
        customPaging: () => (
            <div className="w-[10px] h-[10px] rounded-full bg-[#D7D7D7] hover:bg-white transition" />
        ),
    };

    return (
        <section className="w-full bg-[#EE1C25] px-13 my-18 max-lg:mb-8 max-md:px-[20px] flex justify-center">
            <div className="flex flex-row max-lg:flex-col items-center w-full richTextSection">
                {/* Left Logo */}
                <div className="give_red_slider flex justify-center items-center w-[416px] h-[380px] bg-white shadow-[0px_0px_29.600000381469727px_0px_rgba(0,0,0,0.30)] p-10 -mt-10 -mb-10 max-md:w-full">
                    <Slider {...settings} className="w-full h-full">
                        {data?.media?.map((img: { images: { url: string, alt: string } }, idx: number) => (
                            <div
                                key={idx}
                                className="relative w-full h-[320px] flex justify-center items-center"
                            >
                                {
                                    img?.images?.url &&
                                    <Image
                                        src={img?.images?.url}
                                        alt={img.images?.alt}
                                        width={280}
                                        height={280}
                                        className="object-contain mx-auto"
                                    />
                                }
                            </div>
                        ))}
                    </Slider>
                </div>

                {/* Right Content */}
                <div className="flex-1 p-12 mb-6 max-lg:mt-7 text-[20px] max-md:text-[15px]  font-normal leading-[124%] tracking-[-4%] text-[#FFF] max-lg:px-0 max-md:mb-0">
                    {/* <p className="mb-6 text-[20px] font-normal leading-[124%] tracking-[-4%] text-[#FFF]">
                    
                    </p> */}
                    <LexicalViewer value={data?.bottomDescription} />

                </div>
            </div>
        </section>
    );
}
