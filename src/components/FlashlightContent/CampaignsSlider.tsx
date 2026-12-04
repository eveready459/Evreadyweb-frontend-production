"use client";
import { useState, useEffect } from "react";
import Slider from "react-slick";
import Image from "next/image";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const CustomPrev = ({ onClick }: any) => (
    <button
        onClick={onClick}
        className="w-[49px] h-[49px] absolute -top-[88px] max-lg:-top-20 max-md:top-full right-[105px] border border-[#818181] flex items-center justify-center text-white cursor-pointer max-md:left-[43%] max-md:translate-x-[-50%]"
    >
        <Image src={"/images/arrow_left.svg"} alt="arrow_left" width={6} height={6} priority />
    </button>
);

const CustomNext = ({ onClick }: any) => (
    <button
        onClick={onClick}
        className="w-[49px] h-[49px] absolute -top-[88px] max-lg:-top-20 max-md:top-full right-[48px] border border-[#818181] flex items-center justify-center text-white cursor-pointer max-md:left-[57%] max-md:translate-x-[-50%]"
    >
        <Image src={"/images/arrow_right.svg"} alt="arrow_right" width={6} height={6} priority />
    </button>
);

export default function CampaignsSlider({ data }: any) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [activeIndex, setActiveIndex] = useState(0);

    useEffect(() => {
        if (isModalOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }

        return () => {
            document.body.style.overflow = "auto";
        };
    }, [isModalOpen]);

    const settings = {
        dots: false,
        infinite: false,
        speed: 600,
        slidesToShow: 1,
        slidesToScroll: 1,
        centerMode: true,
        centerPadding: "120px",
        nextArrow: <CustomNext />,
        prevArrow: <CustomPrev />,
        responsive: [
            {
                breakpoint: 1199,
                settings: { slidesToShow: 1, initialSlide: 0, centerPadding: "70px" },
            },
            {
                breakpoint: 767,
                settings: { slidesToShow: 1, centerMode: false, centerPadding: "0px", },
            },
        ],
    };

    return (
        <section className="w-full bg-white pt-10 max-lg:pt-10 pb-8 px-12 pr-0 max-lg:pl-5 max-md:pr-5 relative">
            <div className="flex items-center justify-between mb-9 pr-12 max-md:justify-center max-md:mb-5">
                <h2 className="text-[54px] max-xl:text-[35px] max-lg:text-[34px] leading-[105%] tracking-[-1%] font-normal italic uppercase text-black max-md:text-center">
                    {data?.heading}
                </h2>
            </div>
            <div className="relative campaign_slider">
                <Slider {...settings}>
                    {data?.points.map((slide: any, index: number) => (
                        <div key={index} className="pr-4 max-lg:pr-0 max-xl:mx-2 max-md:mx-0">
                            <div className="relative w-full h-[850px] max-2xl:h-[620px] max-xl:h-[500px] campaigns_item bg-black">
                                {slide?.thumbnailDesktop?.url && (
                                    <Image
                                        src={slide.thumbnailDesktop?.url}
                                        alt={slide.thumbnailDesktop?.alt}
                                        fill
                                        className="object-cover max-md:hidden"
                                    />
                                )}
                                {slide?.thumbnailMobile?.url && (
                                    <Image
                                        src={slide.thumbnailMobile?.url}
                                        alt={slide.thumbnailMobile?.alt}
                                        fill
                                        className="object-cover max-md:block hidden"
                                    />
                                )}

                                <div className="absolute inset-0 flex justify-center items-center">
                                    <button
                                        className="w-[100px] h-[100px] cursor-pointer max-xl:w-[80px] max-xl:h-[80px] flex items-center justify-center max-lg:w-[60px] max-lg:h-[60px] transition-all duration-300 hover:scale-110"
                                        onClick={() => {
                                            setIsModalOpen(true);
                                            setActiveIndex(index);
                                        }}
                                    >
                                        <Image
                                            src="/images/video_play.png"
                                            alt="Life at Eveready"
                                            width={100}
                                            height={100}
                                            priority
                                        />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </Slider>

                {/* Video Modal */}
                {isModalOpen && (
                    <div
                        className="fixed inset-0 z-[9999] bg-[#000000a8] flex items-center justify-center"
                        onClick={() => setIsModalOpen(false)}
                    >
                        <div
                            className="relative bg-white text-black w-[75%] max-lg:w-[95%] p-8 max-lg:p-4 max-md:p-2 z-50 border-4 border-[#EE1C25] overflow-hidden aspect-video"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {data?.points[activeIndex]?.video?.url && (
                                <iframe
                                    src={data?.points[activeIndex]?.video?.url}
                                    className="w-full h-full"
                                    allow="autoplay; encrypted-media"
                                    allowFullScreen
                                ></iframe>
                            )}
                            <button
                                className="absolute top-0 right-0 bg-[#EE1C25] text-white w-10 max-lg:w-8 h-10 max-lg:h-8 flex items-center justify-center cursor-pointer"
                                onClick={() => setIsModalOpen(false)}
                            >
                                <span className="transition-transform duration-500 rotate-0 hover:-rotate-180">
                                    ✕
                                </span>
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}
